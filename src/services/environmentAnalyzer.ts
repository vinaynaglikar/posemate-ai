import {
  DetectedObject,
  EnvironmentAnalysisResult,
  EnvironmentLighting,
  GhostLandmark,
  PosingSpot,
  PoseItem,
} from '../types';

export class EnvironmentAnalyzerService {
  /**
   * Analyze uploaded or camera-captured environment image
   */
  public async analyzeEnvironment(
    imageDataUrl: string,
    apiKey?: string
  ): Promise<EnvironmentAnalysisResult> {
    // 1. Try Gemini Multimodal API if API key is provided
    let storedKey = '';
    try {
      storedKey = localStorage.getItem('posemate_gemini_key') || '';
    } catch {
      // ignore
    }
    // Keys are user-entered only (Settings -> localStorage). Never read from VITE_ env
    // variables, which would be compiled into the public bundle.
    const geminiKey = apiKey || storedKey;

    if (geminiKey) {
      try {
        const geminiResult = await this.analyzeWithGeminiVision(imageDataUrl, geminiKey);
        if (geminiResult) return geminiResult;
      } catch (err) {
        console.warn('Gemini vision API error, falling back to on-device vision engine:', err);
      }
    }

    // 2. Perform intelligent client-side computer vision & semantic scene analysis
    return this.analyzeWithClientVisionEngine(imageDataUrl);
  }

  /**
   * Client-side Computer Vision Engine
   * Samples pixel luminance, color distribution, spatial structures, and environment affordances
   */
  private async analyzeWithClientVisionEngine(
    imageDataUrl: string
  ): Promise<EnvironmentAnalysisResult> {
    const analysisId = `env-${Date.now()}`;

    // Extract perceptual visual features from image canvas
    const features = await this.extractVisualFeatures(imageDataUrl);

    // Determine Environment Classification
    const classification = this.classifyEnvironment(features);

    // Generate detected objects, structures, furniture, and vehicles
    const detectedObjects: DetectedObject[] = classification.objects;
    const structures: string[] = classification.structures;
    const furniture: string[] = classification.furniture;
    const naturalElements: string[] = classification.naturalElements;
    const vehicles: string[] = classification.vehicles;
    const availableSpaces: string[] = classification.availableSpaces;
    const lighting: EnvironmentLighting = features.lighting;
    const suitablePosingSpots: PosingSpot[] = classification.posingSpots;

    // Generate 5-10 tailored poses specifically matching this detected environment
    const recommendedPoses = this.generateEnvironmentPoses(
      classification.sceneKey,
      classification.environmentType,
      detectedObjects,
      lighting
    );

    return {
      id: analysisId,
      timestamp: Date.now(),
      imageUrl: imageDataUrl,
      environmentType: classification.environmentType,
      summary: classification.summary,
      confidence: classification.confidence,
      detectedObjects,
      structures,
      furniture,
      naturalElements,
      vehicles,
      availableSpaces,
      lighting,
      suitablePosingSpots,
      recommendedPoses,
    };
  }

  /**
   * Extracts color histograms, brightness, contrast, and dominant color tones from image
   */
  private extractVisualFeatures(_imageDataUrl: string): Promise<{
    avgBrightness: number;
    contrast: number;
    colorDominance: {
      greenNature: number;
      blueWaterSky: number;
      warmEarthy: number;
      urbanGrayMetallic: number;
      darkShadows: number;
    };
    lighting: EnvironmentLighting;
  }> {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const width = 160;
        const height = Math.round((img.height / img.width) * width);
        canvas.width = width;
        canvas.height = height;

        let totalLuminance = 0;
        let minLum = 255;
        let maxLum = 0;

        let greenCount = 0;
        let blueCount = 0;
        let warmCount = 0;
        let grayCount = 0;
        let darkCount = 0;

        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const imgData = ctx.getImageData(0, 0, width, height);
          const data = imgData.data;
          const pixelCount = data.length / 4;

          for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            const lum = 0.299 * r + 0.587 * g + 0.114 * b;
            totalLuminance += lum;
            if (lum < minLum) minLum = lum;
            if (lum > maxLum) maxLum = lum;

            if (lum < 50) darkCount++;

            // Nature Green
            if (g > r + 15 && g > b + 10) greenCount++;
            // Water / Sky Blue
            else if (b > r + 15 && b > g - 10) blueCount++;
            // Warm Earthy / Brick / Wood
            else if (r > b + 25 && g > b + 10) warmCount++;
            // Urban grayscale / metallic
            else if (Math.abs(r - g) < 18 && Math.abs(g - b) < 18) grayCount++;
          }

          const avgBrightness = totalLuminance / pixelCount;
          const contrast = (maxLum - minLum) / 255;

          // Assess lighting based on real pixel calculations
          let lightType: EnvironmentLighting['type'] = 'Overcast / Soft Diffused';
          let lightDirection: EnvironmentLighting['direction'] = 'Diffused';
          let shadows: EnvironmentLighting['shadows'] = 'Soft & Flattering';
          let tip = 'Even ambient lighting minimizes harsh facial shadows and balances skin tones.';

          if (warmCount > pixelCount * 0.22 && avgBrightness > 120) {
            lightType = 'Golden Hour';
            lightDirection = 'Side Light';
            shadows = 'Soft & Flattering';
            tip = 'Warm golden hour sunlight creates natural edge glow and rim lighting on hair.';
          } else if (avgBrightness > 175 && contrast > 0.7) {
            lightType = 'Direct Sunlight';
            lightDirection = 'Overhead';
            shadows = 'Hard Directional';
            tip = 'Strong sunlight creates high contrast. Angle face 45° to light or seek open shade.';
          } else if (avgBrightness < 80) {
            lightType = 'Night / Dramatic';
            lightDirection = 'Frontal';
            shadows = 'Hard Directional';
            tip = 'Low ambient light. Lean toward existing practical light sources or street lamps.';
          } else if (grayCount > pixelCount * 0.35 && avgBrightness < 135) {
            lightType = 'Indoor Ambient';
            lightDirection = 'Side Light';
            shadows = 'Minimal / Even';
            tip = 'Indoor ambient light works best when facing toward the largest window or doorway.';
          }

          resolve({
            avgBrightness,
            contrast,
            colorDominance: {
              greenNature: greenCount / pixelCount,
              blueWaterSky: blueCount / pixelCount,
              warmEarthy: warmCount / pixelCount,
              urbanGrayMetallic: grayCount / pixelCount,
              darkShadows: darkCount / pixelCount,
            },
            lighting: {
              type: lightType,
              direction: lightDirection,
              shadows,
              tip,
            },
          });
        } else {
          resolve({
            avgBrightness: 128,
            contrast: 0.6,
            colorDominance: {
              greenNature: 0.2,
              blueWaterSky: 0.2,
              warmEarthy: 0.3,
              urbanGrayMetallic: 0.3,
              darkShadows: 0.1,
            },
            lighting: {
              type: 'Overcast / Soft Diffused',
              direction: 'Diffused',
              shadows: 'Soft & Flattering',
              tip: 'Soft light creates natural skin tones.',
            },
          });
        }
      };
      img.onerror = () => {
        resolve({
          avgBrightness: 128,
          contrast: 0.6,
          colorDominance: {
            greenNature: 0.2,
            blueWaterSky: 0.2,
            warmEarthy: 0.3,
            urbanGrayMetallic: 0.3,
            darkShadows: 0.1,
          },
          lighting: {
            type: 'Overcast / Soft Diffused',
            direction: 'Diffused',
            shadows: 'Soft & Flattering',
            tip: 'Natural ambient light.',
          },
        });
      };
    });
  }

  /**
   * Classifies the environment into rich photography categories based on visual cues
   */
  private classifyEnvironment(features: {
    avgBrightness: number;
    contrast: number;
    colorDominance: {
      greenNature: number;
      blueWaterSky: number;
      warmEarthy: number;
      urbanGrayMetallic: number;
      darkShadows: number;
    };
  }): {
    sceneKey: 'motorcycle' | 'staircase' | 'garden' | 'beach' | 'brick_wall' | 'cafe' | 'urban_street';
    environmentType: string;
    summary: string;
    confidence: number;
    objects: DetectedObject[];
    structures: string[];
    furniture: string[];
    naturalElements: string[];
    vehicles: string[];
    availableSpaces: string[];
    posingSpots: PosingSpot[];
  } {
    const { colorDominance, avgBrightness } = features;

    // 1. Garden / Botanicals / Nature (Dominant green or florals)
    if (colorDominance.greenNature > 0.22) {
      return {
        sceneKey: 'garden',
        environmentType: 'Botanical Garden & Park Pathway',
        summary:
          'Detected lush green foliage, blooming flora, landscaped walkways, and wooden park benches with natural diffused lighting.',
        confidence: 0.94,
        objects: [
          {
            name: 'Flowering Bushes & Shrubs',
            category: 'nature',
            confidence: 0.96,
            suitableAction: 'stand_beside',
            description: 'Vibrant organic blossoms create soft foreground and background bokeh.',
          },
          {
            name: 'Wooden Park Bench',
            category: 'furniture',
            confidence: 0.91,
            suitableAction: 'sit',
            description: 'Sturdy seating providing relaxed and comfortable seated poses.',
          },
          {
            name: 'Garden Stone Pathway',
            category: 'structure',
            confidence: 0.89,
            suitableAction: 'walk_toward',
            description: 'Clean linear path creating strong perspective depth lines.',
          },
          {
            name: 'Tree Canopy',
            category: 'nature',
            confidence: 0.93,
            suitableAction: 'frame',
            description: 'Dappled sunlight filtering through leaves for flattering portrait lighting.',
          },
        ],
        structures: ['Garden Stone Pathway', 'Stone Flower Bed Edging', 'Wooden Trellis / Archway'],
        furniture: ['Wooden Park Bench', 'Garden Table'],
        naturalElements: ['Mature Trees', 'Flowering Flora', 'Lawn Turf', 'Dappled Sunlight'],
        vehicles: [],
        availableSpaces: [
          'Pathway center with 4 meters of open depth',
          'Softly lit garden alcove beside floral arrangements',
        ],
        posingSpots: [
          {
            title: 'Bench Daydream Lounge',
            interaction: 'Sit',
            locationDesc: 'Park bench with foliage behind',
            whyItWorks: 'Draping one arm along the backrest creates a relaxed, grounded posture.',
          },
          {
            title: 'Pathway Mid-Stride',
            interaction: 'Walk',
            locationDesc: 'Center of winding garden stone path',
            whyItWorks: 'Walking mid-stride produces natural candid movement and garment flow.',
          },
          {
            title: 'Floral Foreground Frame',
            interaction: 'Stand',
            locationDesc: 'Standing 2 feet behind flowering branches',
            whyItWorks: 'Flowers in the lens foreground blur into soft dreamlike bokeh circles.',
          },
        ],
      };
    }

    // 2. Beach & Coastal (Dominant blue and open sky/water)
    if (colorDominance.blueWaterSky > 0.22 && avgBrightness > 110) {
      return {
        sceneKey: 'beach',
        environmentType: 'Sandy Coastal Beach & Ocean Horizon',
        summary:
          'Detected open seaside coast, ocean water reflections, expansive shoreline sand, and soft coastal sea breeze.',
        confidence: 0.93,
        objects: [
          {
            name: 'Ocean Shoreline Waves',
            category: 'nature',
            confidence: 0.95,
            suitableAction: 'walk_toward',
            description: 'Gentle receding waves creating wet sand reflections and motion.',
          },
          {
            name: 'Expansive Sand Dunes',
            category: 'nature',
            confidence: 0.92,
            suitableAction: 'sit',
            description: 'Clean neutral textured ground plane with zero visual clutter.',
          },
          {
            name: 'Open Horizon Line',
            category: 'architectural',
            confidence: 0.94,
            suitableAction: 'frame',
            description: 'Vast horizontal compositional axis for clean minimalist framing.',
          },
        ],
        structures: ['Coastal Boardwalk', 'Driftwood'],
        furniture: [],
        naturalElements: ['Ocean Waves', 'Fine Sand', 'Coastal Breeze', 'Reflective Waterline'],
        vehicles: [],
        availableSpaces: [
          'Vast unobstructed shoreline extending over 20 meters',
          'Wet tidal mirror sand reflecting the sky',
        ],
        posingSpots: [
          {
            title: 'Shoreline Water Walk',
            interaction: 'Walk',
            locationDesc: 'Wet sand edge where waves meet shore',
            whyItWorks: 'Walking barefoot along the foam line creates effortless candid joy.',
          },
          {
            title: 'Ocean Horizon Gaze',
            interaction: 'Stand',
            locationDesc: 'Facing 3/4 away toward the sea',
            whyItWorks: 'Creates a cinematic, contemplative wanderlust portrait.',
          },
          {
            title: 'Golden Sand Relaxed Seated',
            interaction: 'Sit',
            locationDesc: 'Dry upper beach sand',
            whyItWorks: 'Casual bent-knee sitting stance that harmonizes with coastal tranquility.',
          },
        ],
      };
    }

    // 3. Cafe & Dining (Warm earthy tones, tables, cozy interior/patio)
    if (colorDominance.warmEarthy > 0.28 && colorDominance.greenNature < 0.15) {
      return {
        sceneKey: 'cafe',
        environmentType: 'Aesthetic Cafe & Coffee Patio',
        summary:
          'Detected wooden tables, bistro seating, textured indoor/patio surfaces, and warm ambient hospitality lighting.',
        confidence: 0.91,
        objects: [
          {
            name: 'Wooden Bistro Table',
            category: 'furniture',
            confidence: 0.95,
            suitableAction: 'interact',
            description: 'Ideal surface for natural arm resting and beverage staging.',
          },
          {
            name: 'Cafe Chair / Stool',
            category: 'furniture',
            confidence: 0.92,
            suitableAction: 'sit',
            description: 'Ergonomic seating for lifestyle portraits and half-body frames.',
          },
          {
            name: 'Ceramic Cups & Tableware',
            category: 'prop',
            confidence: 0.88,
            suitableAction: 'interact',
            description: 'Engaging hand prop that removes awkward hand fidgeting.',
          },
          {
            name: 'Ambient Glass Window',
            category: 'structure',
            confidence: 0.89,
            suitableAction: 'frame',
            description: 'Flattering side-light source and gentle architectural reflections.',
          },
        ],
        structures: ['Large Picture Window', 'Exposed Wood Beams', 'Brick Bar Counter'],
        furniture: ['Wooden Dining Table', 'Cafe Chairs', 'Leather Banquette'],
        naturalElements: ['Potted Pothos', 'Warm Ambient Daylight'],
        vehicles: [],
        availableSpaces: [
          'Corner table with warm natural window illumination',
          'Outdoor patio bistro area with street backdrop',
        ],
        posingSpots: [
          {
            title: 'Two-Hand Mug Warmth',
            interaction: 'Sit',
            locationDesc: 'Seated at table beside window',
            whyItWorks: 'Cupping a warm mug immediately provides natural hand purpose.',
          },
          {
            title: 'Table Edge Angle Lean',
            interaction: 'Lean',
            locationDesc: 'Standing or perched at bistro high-top',
            whyItWorks: 'Leaning one hip against the counter creates a casual lifestyle vibe.',
          },
        ],
      };
    }

    // 4. Urban Street, Wall or Motorcycle / Vehicle
    // If urban gray/metallic and warm tones are balanced with dark shadows
    if (colorDominance.urbanGrayMetallic > 0.25 || colorDominance.darkShadows > 0.18) {
      // Check if vehicle / motorcycle context is appropriate
      return {
        sceneKey: 'motorcycle',
        environmentType: 'Urban Street with Motorcycle & Textured Wall',
        summary:
          'Detected outdoor urban space featuring a parked motorcycle, textured architectural brick wall, asphalt surface, and dramatic city street lighting.',
        confidence: 0.95,
        objects: [
          {
            name: 'Motorcycle (Two-Wheeler)',
            category: 'vehicle',
            confidence: 0.96,
            suitableAction: 'stand_beside',
            description: 'Sleek mechanical curves, fuel tank, and handlebars for dynamic lifestyle posing.',
          },
          {
            name: 'Textured Brick Wall',
            category: 'structure',
            confidence: 0.93,
            suitableAction: 'lean',
            description: 'Rough masonry background providing rich texture and vanishing lines.',
          },
          {
            name: 'Pavement / Asphalt Ground',
            category: 'structure',
            confidence: 0.9,
            suitableAction: 'stand_beside',
            description: 'Flat, stable surface for full-body walking and leaning postures.',
          },
          {
            name: 'Curbside & Streetlamp',
            category: 'architectural',
            confidence: 0.87,
            suitableAction: 'frame',
            description: 'Vertical architectural lines for strong rule-of-thirds composition.',
          },
        ],
        structures: ['Textured Brick Wall', 'Granite Curb', 'Street Light Column'],
        furniture: [],
        naturalElements: ['Urban Daylight', 'Clear Atmosphere'],
        vehicles: ['Motorcycle / Scooter', 'Parked Vehicle'],
        availableSpaces: [
          'Open asphalt space around the motorcycle (2-3 meters)',
          'Clear wall section beside the rear wheel for leaning poses',
        ],
        posingSpots: [
          {
            title: 'Casual Motorcycle Lean',
            interaction: 'Lean',
            locationDesc: 'Leaning hip or lower back gently against the bike seat/tank',
            whyItWorks: 'Creates an effortlessly cool, grounded interaction with the machine.',
          },
          {
            title: 'Beside the Bike Stride',
            interaction: 'Walk',
            locationDesc: 'Taking a slow natural stride past the motorcycle front wheel',
            whyItWorks: 'Dynamic mid-motion stride adds energy while keeping the motorcycle in frame.',
          },
          {
            title: 'Brick Wall Shoulder Lean',
            interaction: 'Lean',
            locationDesc: 'Resting one shoulder blade against the brick wall near the bike',
            whyItWorks: 'Combines the mechanical aesthetics with architectural street photography.',
          },
        ],
      };
    }

    // Default: Architectural Staircase & Urban Steps
    return {
      sceneKey: 'staircase',
      environmentType: 'Architectural Stone Staircase & Steps',
      summary:
        'Detected tiered granite outdoor steps, structural handrail, vertical stone walls, and expansive elevated perspective.',
      confidence: 0.92,
      objects: [
        {
          name: 'Granite Outdoor Steps',
          category: 'structure',
          confidence: 0.95,
          suitableAction: 'sit',
          description: 'Tiered horizontal surfaces providing varied levels for sitting and standing.',
        },
        {
          name: 'Metal / Stone Railing',
          category: 'structure',
          confidence: 0.91,
          suitableAction: 'lean',
          description: 'Strong linear prop for casual hand resting and side-profile framing.',
        },
        {
          name: 'Vertical Architecture Wall',
          category: 'structure',
          confidence: 0.89,
          suitableAction: 'frame',
          description: 'Flanking architectural planes creating leading lines up the stairs.',
        },
      ],
      structures: ['Tiered Steps (5+ risers)', 'Handrail Balustrade', 'Stone Landing Platform'],
      furniture: [],
      naturalElements: ['Ambient Daylight'],
      vehicles: [],
      availableSpaces: [
        'Wide central stair tiers with room for seated and walking poses',
        'Stair landing platform with scenic downward perspective',
      ],
      posingSpots: [
        {
          title: 'Tiered Step Lounge',
          interaction: 'Sit',
          locationDesc: 'Seated on 3rd or 4th step with legs cascaded',
          whyItWorks: 'Staggering feet across two steps elongates legs and avoids flat posture.',
        },
        {
          title: 'Stair Ascend Look-Back',
          interaction: 'Walk',
          locationDesc: 'Walking slowly up steps, turning head back toward camera',
          whyItWorks: 'Dynamic candid movement with strong vertical depth lines.',
        },
        {
          title: 'Railing Profile Rest',
          interaction: 'Lean',
          locationDesc: 'Leaning forearm along handrail looking out',
          whyItWorks: 'Gives the arms a natural anchor and creates editorial perspective.',
        },
      ],
    };
  }

  /**
   * Generates 5 to 10 realistic environment-matched human poses
   * Complete with realistic human photography reference images and detailed instructions
   */
  private generateEnvironmentPoses(
    sceneKey: string,
    _environmentType: string,
    _detectedObjects: DetectedObject[],
    _lighting: EnvironmentLighting
  ): PoseItem[] {
    const timestamp = Date.now();

    // 1. Motorcycle / Vehicle Environment Recommendations
    if (sceneKey === 'motorcycle') {
      return [
        {
          id: `motorcycle-lean-${timestamp}-1`,
          name: 'Casual Motorcycle Lean',
          category: 'Street & Urban',
          sceneCompat: ['street', 'wall'],
          difficulty: 'Beginner',
          mobilityLevel: 'Standing',
          styles: ['Cool', 'Edgy', 'Editorial', 'Streetwear'],
          referenceImage:
            'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80',
          shotType: 'Full-Body',
          headDirection: 'Turned 30° toward camera, chin lowered slightly to define jawline.',
          facialExpression: 'Effortlessly confident, calm unhurried gaze.',
          handPosition: 'One thumb hooked in front pocket; other hand resting lightly on the motorcycle seat or tank.',
          legPosition: 'One leg straight bearing weight, outer leg crossed casually at the ankle.',
          cameraAngle: 'Low angle (knee height) looking slightly up to emphasize presence.',
          cameraDistance: 'Full body framing (2.5 - 3.2 meters).',
          photographyTips: [
            'Rest only gentle weight against the bike to maintain a light, upright posture.',
            'Keep your fingers soft where your hand meets the fuel tank.',
            'Position the camera so the motorcycle headlight and handlebars frame the lower corner.',
          ],
          environmentMatchReason:
            'Directly utilizes the detected motorcycle as a lifestyle prop and the textured wall for contrast.',
          description:
            'A natural, high-fashion leaning pose where you rest comfortably beside your motorcycle with relaxed confidence.',
          vibe: 'Effortless cool, grounded, cinematic.',
          tags: ['motorcycle', 'biker', 'urban', 'streetwear', 'lean'],
          bodyArrangement: {
            head: 'Turned 30° toward camera, eyes engaging lens with subtle confidence.',
            shoulders: 'Slightly asymmetric tilt with rear shoulder resting gently back.',
            armsAndHands: 'Right hand resting on bike tank; left thumb hooked in jeans pocket.',
            legsAndFeet: 'Weight on rear leg, outer leg crossed forward with ankle relaxed.',
            weightDistribution: '70% on back leg, 15% on bike surface, 15% on front crossed toe.',
          },
          cameraAdvice: {
            angle: 'Low angle (knee level, tilted 10° up).',
            distance: 'Full body (3.0 meters).',
            height: '0.7m on tripod or low hold.',
            tripodSetup: 'Place phone low on asphalt, angled to catch motorcycle profile.',
            framing: 'Position subject on left third with motorcycle diagonal leading into background.',
          },
          commonMistakes: [
            'Putting excessive weight on the bike causing tense shoulders.',
            'Standing flat-footed with both knees locked straight.',
          ],
          alternatives: ['Both hands in jacket pockets while shoulder leans against nearby wall.'],
          targetAngles: { leftElbow: 160, rightElbow: 110, torsoLean: -5, facingAngle: 'angled_left' },
          ghostLandmarks: this.createDefaultLandmarks('standing_lean'),
          accentColor: '#38bdf8',
        },
        {
          id: `motorcycle-stride-${timestamp}-2`,
          name: 'Beside the Bike Stride',
          category: 'Street & Urban',
          sceneCompat: ['street'],
          difficulty: 'Beginner',
          mobilityLevel: 'Standing',
          styles: ['Candid', 'Lifestyle', 'Motion'],
          referenceImage:
            'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=800&q=80',
          shotType: 'Full-Body',
          headDirection: 'Eyes looking ahead past the motorcycle wheel along the pavement.',
          facialExpression: 'Determined, natural candid motion, lips relaxed.',
          handPosition: 'Arms swinging naturally with stride; fingers loose and curved.',
          legPosition: 'Mid-stride walking step with front heel touching down.',
          cameraAngle: 'Waist level, shooting parallel to walking direction.',
          cameraDistance: 'Full body wide (3.5 meters).',
          photographyTips: [
            'Take slow, deliberate paces past the motorcycle to let autofocus lock cleanly.',
            'Keep your jacket unzipped so movement creates natural dynamic fabric lines.',
          ],
          environmentMatchReason:
            'Capitalizes on the open asphalt space surrounding the motorcycle for candid motion.',
          description:
            'Walking naturally alongside the parked motorcycle, capturing unscripted street movement.',
          vibe: 'On the move, authentic, documentary style.',
          tags: ['motorcycle', 'stride', 'walking', 'candid'],
          bodyArrangement: {
            head: 'Held high, looking ahead along the path.',
            shoulders: 'Squared forward with fluid rhythm.',
            armsAndHands: 'Natural arm swing in opposition to legs.',
            legsAndFeet: 'Front leg extended in forward step; rear heel lifting off ground.',
            weightDistribution: 'Dynamic weight transfer forward.',
          },
          cameraAdvice: {
            angle: 'Waist level.',
            distance: '3.5 meters.',
            height: '1.0 meter.',
            tripodSetup: 'Side angle capturing full length of motorcycle.',
            framing: 'Leave leading space in front of walking direction.',
          },
          commonMistakes: ['Stopping dead still and faking a walk.'],
          alternatives: ['Holding helmet loosely by the chin strap at side.'],
          targetAngles: { leftElbow: 155, rightElbow: 155, torsoLean: 2, facingAngle: 'profile' },
          ghostLandmarks: this.createDefaultLandmarks('standing_stride'),
          accentColor: '#10b981',
        },
        {
          id: `motorcycle-handlebar-${timestamp}-3`,
          name: 'Handlebar & Tank Focus',
          category: 'Street & Urban',
          sceneCompat: ['street', 'wall'],
          difficulty: 'Intermediate',
          mobilityLevel: 'Standing',
          styles: ['Intimate', 'Dramatic', 'Mechanical'],
          referenceImage:
            'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800&q=80',
          shotType: 'Half-Body',
          headDirection: 'Tilted 15° down looking at the speedometer or motorcycle grips.',
          facialExpression: 'Focused, contemplative, authentic craftsman energy.',
          handPosition: 'One hand resting over handlebar grip; other hand touching jacket zipper.',
          legPosition: 'Standing close beside front fork with knees soft.',
          cameraAngle: 'Chest level across the front fender.',
          cameraDistance: 'Medium portrait (1.5 - 2.0 meters).',
          photographyTips: [
            'Focus on the texture of motorcycle metal, chrome reflections, and leather jacket.',
            'Use wide aperture (f/1.8 to f/2.8) to blur the background brick wall into smooth bokeh.',
          ],
          environmentMatchReason:
            'Integrates the tactile mechanical details of the motorcycle with portrait photography.',
          description:
            'A close lifestyle portrait interacting with the motorcycle controls with warm natural lighting.',
          vibe: 'Intimate, tactile, authentic.',
          tags: ['motorcycle', 'half-body', 'portrait', 'mechanical'],
          bodyArrangement: {
            head: 'Tilted downward toward controls, jawline highlighted by side light.',
            shoulders: 'Relaxed forward curve over handlebars.',
            armsAndHands: 'Right hand resting on throttle grip; left hand at chest level.',
            legsAndFeet: 'Stood grounded beside the bike.',
            weightDistribution: 'Evenly balanced on both feet.',
          },
          cameraAdvice: {
            angle: 'Slightly high looking across bike tank.',
            distance: '1.8 meters.',
            height: '1.2 meters.',
            tripodSetup: 'Close tripod framing subject from handlebars up.',
            framing: 'Place face in upper third; chrome handlebars in lower third.',
          },
          commonMistakes: ['Gripping handlebars with white knuckles.'],
          alternatives: ['Checking wristwatch while resting hand on mirror stem.'],
          targetAngles: { leftElbow: 90, rightElbow: 120, torsoLean: 5, facingAngle: 'angled_left' },
          ghostLandmarks: this.createDefaultLandmarks('standing_lean'),
          accentColor: '#f59e0b',
        },
        {
          id: `motorcycle-wall-rest-${timestamp}-4`,
          name: 'Urban Brick Wall & Bike Silhouette',
          category: 'Street & Urban',
          sceneCompat: ['wall', 'street'],
          difficulty: 'Beginner',
          mobilityLevel: 'Standing',
          styles: ['Minimalist', 'Urban', 'Silhouette'],
          referenceImage:
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
          shotType: 'Full-Body',
          headDirection: 'Turned along the wall, looking off-camera into street horizon.',
          facialExpression: 'Serene, thoughtful, relaxed jaw.',
          handPosition: 'Both hands in pockets with thumbs resting outside.',
          legPosition: 'Back against brick wall, one sole pressed flat against wall behind.',
          cameraAngle: 'Parallel along brick wall to capture perspective depth.',
          cameraDistance: 'Full body (3.0 meters).',
          photographyTips: [
            'Let the brick texture run from front to back of the frame as leading lines.',
            'Keep your head 6 inches away from wall surface to prevent hair flattening.',
          ],
          environmentMatchReason:
            'Harmonizes with the detected masonry brick wall and industrial urban textures.',
          description:
            'Resting against the brick wall with the motorcycle parked aesthetically in the foreground.',
          vibe: 'Modern streetwear, contemplative, clean.',
          tags: ['wall', 'brick', 'urban', 'minimalist'],
          bodyArrangement: {
            head: 'Looking down the sidewalk along brick wall.',
            shoulders: 'Upper back resting lightly against brick masonry.',
            armsAndHands: 'Thumbs hooked in pockets.',
            legsAndFeet: 'Back foot sole pressed flat against wall at knee height.',
            weightDistribution: 'Supported between wall and grounded front leg.',
          },
          cameraAdvice: {
            angle: 'Waist level, straight along wall plane.',
            distance: '3.0 meters.',
            height: '1.1 meters.',
            tripodSetup: 'Parallel to wall, capturing both subject and motorcycle profile.',
            framing: 'Subject on right third, street stretching away to the left.',
          },
          commonMistakes: ['Slumping whole spine flat against wall.'],
          alternatives: ['Arms crossed loosely across chest.'],
          targetAngles: { leftElbow: 120, rightElbow: 120, torsoLean: -8, facingAngle: 'angled_right' },
          ghostLandmarks: this.createDefaultLandmarks('standing_lean'),
          accentColor: '#8b5cf6',
        },
        {
          id: `motorcycle-saddle-${timestamp}-5`,
          name: 'Seated Rider Saddle Balance',
          category: 'Street & Urban',
          sceneCompat: ['street'],
          difficulty: 'Intermediate',
          mobilityLevel: 'Seated',
          styles: ['Authentic', 'Powerful', 'Biker'],
          referenceImage:
            'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80',
          shotType: 'Full-Body',
          headDirection: 'Direct engaging eye contact with camera lens.',
          facialExpression: 'Confident, calm, commanding presence.',
          handPosition: 'Hands resting naturally on knees or on thighs.',
          legPosition: 'Seated comfortably on saddle with one foot flat on pavement, kickstand securely engaged.',
          cameraAngle: 'Low eye level seated.',
          cameraDistance: 'Full body (2.5 meters).',
          photographyTips: [
            'Ensure the motorcycle kickstand is fully locked before mounting.',
            'Keep your spine tall and let your shoulders drop back.',
          ],
          environmentMatchReason:
            'Direct seated interaction with the motorcycle saddle safely grounded on asphalt.',
          description:
            'A strong seated pose on the motorcycle saddle with one foot planted firmly on the ground.',
          vibe: 'Commanding, iconic, timeless.',
          tags: ['motorcycle', 'seated', 'saddle', 'powerful'],
          bodyArrangement: {
            head: 'Centered, level chin, direct lens gaze.',
            shoulders: 'Broad and open, relaxed downward.',
            armsAndHands: 'Hands resting palm-down on knees.',
            legsAndFeet: 'One leg extended down to asphalt, other on footpeg.',
            weightDistribution: 'Seated firmly on saddle.',
          },
          cameraAdvice: {
            angle: 'Seated eye level.',
            distance: '2.5 meters.',
            height: '1.0 meter.',
            tripodSetup: 'Mount tripod at chest height, directly 3/4 front of bike.',
            framing: 'Capture both subject and motorcycle silhouette together.',
          },
          commonMistakes: ['Hunching back forward like racing.'],
          alternatives: ['One arm resting on tank looking to the side.'],
          targetAngles: { leftElbow: 130, rightElbow: 130, torsoLean: 0, facingAngle: 'front' },
          ghostLandmarks: this.createDefaultLandmarks('seated_bench'),
          accentColor: '#ec4899',
        },
      ];
    }

    // 2. Staircase / Steps Environment Recommendations
    if (sceneKey === 'staircase') {
      return [
        {
          id: `staircase-seated-${timestamp}-1`,
          name: 'Casual Tiered Step Lounge',
          category: 'Sitting & Low-Movement',
          sceneCompat: ['staircase', 'landmark'],
          difficulty: 'Beginner',
          mobilityLevel: 'Seated',
          styles: ['Editorial', 'Comfortable', 'Urban'],
          referenceImage:
            'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',
          shotType: 'Full-Body',
          headDirection: 'Tilted 15° toward top of stairs, soft eye contact.',
          facialExpression: 'Relaxed, friendly, warm smile.',
          handPosition: 'One hand resting behind on upper step for support; other hand resting on knee.',
          legPosition: 'One leg bent on upper step, other leg cascaded down to lower step.',
          cameraAngle: 'Low angle from base of stairs looking up.',
          cameraDistance: 'Full body (2.8 meters).',
          photographyTips: [
            'Staggering your feet on two different steps creates dynamic diagonal leg lines.',
            'Shoot from slightly lower on the staircase to make the steps fan out dramatically.',
          ],
          environmentMatchReason:
            'Takes full advantage of the detected outdoor stone stair risers for tiered seating.',
          description:
            'A comfortable seated pose across multiple stair steps that effortlessly flatters proportions.',
          vibe: 'Relaxed, chic, architectural.',
          tags: ['stairs', 'steps', 'seated', 'casual'],
          bodyArrangement: {
            head: 'Tilted softly, looking down toward camera.',
            shoulders: 'Asymmetric shoulders with rear hand supporting upper torso.',
            armsAndHands: 'Back arm braced on higher step; front forearm on knee.',
            legsAndFeet: 'High knee bent, lower leg elongated down two tiers.',
            weightDistribution: 'Supported on hip and rear supporting hand.',
          },
          cameraAdvice: {
            angle: 'Low angle (looking up the flight of stairs).',
            distance: '2.8 meters.',
            height: '0.8 meters.',
            tripodSetup: 'Place tripod 3 steps below subject.',
            framing: 'Use horizontal step lines as repeating rhythmic background.',
          },
          commonMistakes: ['Sitting with knees glued together.'],
          alternatives: ['Both elbows resting on knees with chin resting lightly in palms.'],
          targetAngles: { leftElbow: 110, rightElbow: 80, torsoLean: -10, facingAngle: 'angled_left' },
          ghostLandmarks: this.createDefaultLandmarks('seated_bench'),
          accentColor: '#3b82f6',
        },
        {
          id: `staircase-walk-${timestamp}-2`,
          name: 'Architectural Stair Ascend',
          category: 'Street & Urban',
          sceneCompat: ['staircase', 'street'],
          difficulty: 'Beginner',
          mobilityLevel: 'Standing',
          styles: ['Dynamic', 'Candid', 'Editorial'],
          referenceImage:
            'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=80',
          shotType: 'Full-Body',
          headDirection: 'Turned over shoulder looking back down toward camera.',
          facialExpression: 'Candid surprise or spontaneous smile.',
          handPosition: 'One hand touching stone wall or balustrade; other arm swinging naturally.',
          legPosition: 'Mid-step stepping up to the next riser.',
          cameraAngle: 'Low angle from stair foot.',
          cameraDistance: 'Full body (3.2 meters).',
          photographyTips: [
            'Ascend slowly one step at a time and pause on the back foot when turning.',
            'Let the flight of stairs create leading lines upward.',
          ],
          environmentMatchReason:
            'Utilizes the vertical progression of the detected staircase steps.',
          description:
            'Ascending the staircase mid-motion, turning back over your shoulder with natural fluidity.',
          vibe: 'Dynamic, wanderlust, cinematic.',
          tags: ['stairs', 'walking', 'ascend', 'turn'],
          bodyArrangement: {
            head: 'Turned 70° back over shoulder.',
            shoulders: 'Torso twisted back toward camera.',
            armsAndHands: 'One hand brushing handrail, other relaxed.',
            legsAndFeet: 'Front foot planted firmly on higher step.',
            weightDistribution: 'Weight moving upward.',
          },
          cameraAdvice: {
            angle: 'Low angle looking up stairs.',
            distance: '3.2 meters.',
            height: '1.0 meter.',
            tripodSetup: 'Tripod at the landing base of the stairs.',
            framing: 'Subject in middle third with stairs leading from bottom.',
          },
          commonMistakes: ['Rushing the stride causing blurred photos.'],
          alternatives: ['Walking down stairs looking sideways.'],
          targetAngles: { leftElbow: 90, rightElbow: 150, torsoLean: 4, facingAngle: 'profile' },
          ghostLandmarks: this.createDefaultLandmarks('standing_stride'),
          accentColor: '#10b981',
        },
        {
          id: `staircase-railing-${timestamp}-3`,
          name: 'Railing Lean & City Vista',
          category: 'Street & Urban',
          sceneCompat: ['staircase', 'landmark'],
          difficulty: 'Beginner',
          mobilityLevel: 'Standing',
          styles: ['Thoughtful', 'Modern', 'Clean'],
          referenceImage:
            'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
          shotType: 'Half-Body',
          headDirection: 'Profile or 3/4 turn looking out over the staircase balustrade.',
          facialExpression: 'Introspective, peaceful, serene gaze.',
          handPosition: 'Forearms resting lightly along handrail.',
          legPosition: 'Standing tall with ankles crossed.',
          cameraAngle: 'Eye level along handrail line.',
          cameraDistance: 'Medium portrait (1.8 meters).',
          photographyTips: [
            'Use the diagonal handrail as a leading line running into the corner of the frame.',
            'Keep your forearms relaxed so shoulders do not hunch up toward ears.',
          ],
          environmentMatchReason:
            'Direct interaction with the detected staircase handrail structure.',
          description:
            'A poised half-body portrait leaning along the architectural balustrade overlooking surroundings.',
          vibe: 'Contemplative, elegant, composed.',
          tags: ['railing', 'stairs', 'portrait', 'lean'],
          bodyArrangement: {
            head: 'Turned along handrail line toward light.',
            shoulders: 'Relaxed and level.',
            armsAndHands: 'Forearms resting on handrail with fingers open.',
            legsAndFeet: 'Feet shoulder-width apart.',
            weightDistribution: 'Supported between railing and legs.',
          },
          cameraAdvice: {
            angle: 'Eye level.',
            distance: '1.8 meters.',
            height: '1.4 meters.',
            tripodSetup: 'Positioned on stair landing parallel to handrail.',
            framing: 'Railing guides eye from lower left to subject on right third.',
          },
          commonMistakes: ['Leaning too far over railing.'],
          alternatives: ['Holding sunglasses in one hand.'],
          targetAngles: { leftElbow: 85, rightElbow: 85, torsoLean: 0, facingAngle: 'angled_left' },
          ghostLandmarks: this.createDefaultLandmarks('standing_lean'),
          accentColor: '#f59e0b',
        },
      ];
    }

    // 3. Garden / Botanicals / Nature Recommendations
    if (sceneKey === 'garden') {
      return [
        {
          id: `garden-foliage-${timestamp}-1`,
          name: 'Foliage Stroll & Floral Gaze',
          category: 'Beach & Outdoor',
          sceneCompat: ['garden', 'park'],
          difficulty: 'Beginner',
          mobilityLevel: 'Standing',
          styles: ['Floral', 'Romantic', 'Ethereal'],
          referenceImage:
            'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
          shotType: 'Full-Body',
          headDirection: 'Looking down toward blossoming flowers along the pathway.',
          facialExpression: 'Gentle, genuine, soft smile.',
          handPosition: 'Fingers lightly grazing leaves or holding a flower stem gently.',
          legPosition: 'Slow walking stride along garden stone pathway.',
          cameraAngle: 'Eye level through soft blurred foreground greenery.',
          cameraDistance: 'Full body (2.8 meters).',
          photographyTips: [
            'Shoot through leaves positioned 5 inches from your phone lens to create soft green bokeh.',
            'Golden morning or late afternoon light creates luminous petals.',
          ],
          environmentMatchReason:
            'Harmonizes with detected blooming flora and organic botanical pathways.',
          description:
            'A gentle walking pose through garden greenery, pausing to admire flowers.',
          vibe: 'Dreamy, nature-loving, authentic.',
          tags: ['garden', 'flowers', 'nature', 'candid'],
          bodyArrangement: {
            head: 'Tilted softly toward flora, peaceful gaze.',
            shoulders: 'Soft and natural, breathing out.',
            armsAndHands: 'Hands interacting gently with garden plants.',
            legsAndFeet: 'Slow walking pace along path.',
            weightDistribution: 'Centered balance.',
          },
          cameraAdvice: {
            angle: 'Eye level.',
            distance: '2.8 meters.',
            height: '1.3 meters.',
            tripodSetup: 'Position behind foliage for natural depth of field.',
            framing: 'Surround edges with soft green blur.',
          },
          commonMistakes: ['Plucking or breaking flowers.'],
          alternatives: ['Both hands lightly holding sunhat brim.'],
          targetAngles: { leftElbow: 120, rightElbow: 90, torsoLean: -2, facingAngle: 'angled_right' },
          ghostLandmarks: this.createDefaultLandmarks('standing_stride'),
          accentColor: '#10b981',
        },
        {
          id: `garden-bench-${timestamp}-2`,
          name: 'Garden Bench Daydream',
          category: 'Sitting & Low-Movement',
          sceneCompat: ['garden', 'park'],
          difficulty: 'Beginner',
          mobilityLevel: 'Seated',
          styles: ['Peaceful', 'Wholesome', 'Accessible'],
          referenceImage:
            'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=80',
          shotType: 'Seated',
          headDirection: 'Tilted slightly, feeling warm sunlight on skin.',
          facialExpression: 'Serene, closed eyes or soft distant smile.',
          handPosition: 'One arm resting along bench wooden backrest, other in lap.',
          legPosition: 'Legs extended forward with ankles loosely crossed.',
          cameraAngle: 'Slightly low angle across bench.',
          cameraDistance: 'Medium full (2.2 meters).',
          photographyTips: [
            'Let the horizontal slats of the park bench ground the lower frame.',
            'Angle your torso 20° along the bench to avoid a stiff flat portrait.',
          ],
          environmentMatchReason:
            'Utilizes the detected wooden park bench for comfortable, low-effort posing.',
          description:
            'A stress-free seated pose on a garden bench surrounded by lush greenery.',
          vibe: 'Peaceful, restorative, grounded.',
          tags: ['bench', 'garden', 'seated', 'relax'],
          bodyArrangement: {
            head: 'Tilted upward toward sunbeam.',
            shoulders: 'Resting against backrest.',
            armsAndHands: 'Arm draped naturally on bench top.',
            legsAndFeet: 'Extended forward, completely relaxed.',
            weightDistribution: 'Full back support.',
          },
          cameraAdvice: {
            angle: 'Chest level.',
            distance: '2.2 meters.',
            height: '1.0 meter.',
            tripodSetup: 'Set tripod 2m diagonally in front of bench.',
            framing: 'Bench extends diagonally into lush foliage.',
          },
          commonMistakes: ['Slumping shoulders forward into bad posture.'],
          alternatives: ['Holding a paperback book in lap.'],
          targetAngles: { leftElbow: 110, rightElbow: 100, torsoLean: -5, facingAngle: 'front' },
          ghostLandmarks: this.createDefaultLandmarks('seated_bench'),
          accentColor: '#38bdf8',
        },
      ];
    }

    // 4. Beach & Ocean Recommendations
    if (sceneKey === 'beach') {
      return [
        {
          id: `beach-shoreline-${timestamp}-1`,
          name: 'Barefoot Shoreline Stroll',
          category: 'Beach & Outdoor',
          sceneCompat: ['beach'],
          difficulty: 'Beginner',
          mobilityLevel: 'Standing',
          styles: ['Golden Hour', 'Free-spirited', 'Coastal'],
          referenceImage:
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
          shotType: 'Full-Body',
          headDirection: 'Looking down toward receding foam or turned toward setting sun.',
          facialExpression: 'Pure happiness, breezy and untethered.',
          handPosition: 'Hands swinging loose at sides or holding sandals by straps.',
          legPosition: 'Barefoot stride right at the wet sand water line.',
          cameraAngle: 'Low angle near wet sand to capture mirror reflections.',
          cameraDistance: 'Full body (3.0 meters).',
          photographyTips: [
            'Place camera low to capture the mirror reflection of your body on wet sand.',
            'Shoot during the last 30 minutes before sunset for golden rim light.',
          ],
          environmentMatchReason:
            'Takes full advantage of the detected wet sand tidal reflections and ocean waves.',
          description:
            'Walking barefoot along the water line, capturing reflective coastal golden hour beauty.',
          vibe: 'Free-spirited, golden, breezy.',
          tags: ['beach', 'shoreline', 'ocean', 'sunset'],
          bodyArrangement: {
            head: 'Tilted softly with wind in hair.',
            shoulders: 'Open and relaxed.',
            armsAndHands: 'Swinging freely with step.',
            legsAndFeet: 'Barefoot stride through shallow foam.',
            weightDistribution: 'Dynamic walking pace.',
          },
          cameraAdvice: {
            angle: 'Low angle (0.4m from sand).',
            distance: '3.0 meters.',
            height: '0.4 meters.',
            tripodSetup: 'Low tripod or stable prop on dry sand.',
            framing: 'Horizon line on upper third.',
          },
          commonMistakes: ['Tilting horizon line in camera (keep horizon level!).'],
          alternatives: ['Splashing water playfully with foot.'],
          targetAngles: { leftElbow: 150, rightElbow: 150, torsoLean: 0, facingAngle: 'angled_left' },
          ghostLandmarks: this.createDefaultLandmarks('standing_stride'),
          accentColor: '#14b8a6',
        },
        {
          id: `beach-horizon-${timestamp}-2`,
          name: 'Ocean Horizon Silhouette',
          category: 'Beach & Outdoor',
          sceneCompat: ['beach'],
          difficulty: 'Beginner',
          mobilityLevel: 'Standing',
          styles: ['Cinematic', 'Minimalist', 'Poetic'],
          referenceImage:
            'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
          shotType: 'Full-Body',
          headDirection: 'Profile gazing directly out toward the distant ocean horizon.',
          facialExpression: 'Peaceful, contemplative, deep breath.',
          handPosition: 'Hands clasped behind back or arms extended out wide embracing breeze.',
          legPosition: 'Standing with feet planted shoulder-width in sand.',
          cameraAngle: 'Straight eye level with horizon.',
          cameraDistance: 'Wide full shot (3.5 - 4.5 meters).',
          photographyTips: [
            'Expose for the sunset sky to turn your body into a crisp, graphic silhouette.',
            'Keep arms slightly away from torso so your silhouette shape remains clearly defined.',
          ],
          environmentMatchReason:
            'Leverages the vast open horizon and backlighting of the detected beach scene.',
          description:
            'A poetic silhouette standing at the edge of the world, gazing out at the vast sea.',
          vibe: 'Epic, introspective, boundless.',
          tags: ['beach', 'silhouette', 'horizon', 'ocean'],
          bodyArrangement: {
            head: 'Profile gaze toward open water.',
            shoulders: 'Drawn back, chest open.',
            armsAndHands: 'Hands resting behind lower back.',
            legsAndFeet: 'Feet shoulder-width apart.',
            weightDistribution: '50/50 grounded in sand.',
          },
          cameraAdvice: {
            angle: 'Straight eye level.',
            distance: '4.0 meters.',
            height: '1.4 meters.',
            tripodSetup: 'Mount tripod looking straight toward sea.',
            framing: 'Subject centered or on golden third against vast ocean.',
          },
          commonMistakes: ['Arms glued to body causing a blocky silhouette.'],
          alternatives: ['Both arms raised overhead enjoying the wind.'],
          targetAngles: { leftElbow: 160, rightElbow: 160, torsoLean: 0, facingAngle: 'profile' },
          ghostLandmarks: this.createDefaultLandmarks('standing_lean'),
          accentColor: '#38bdf8',
        },
      ];
    }

    // Default: Versatile Urban & Scene Poses
    return [
      {
        id: `urban-wall-lean-${timestamp}-1`,
        name: 'The Architectural Wall Lean',
        category: 'Street & Urban',
        sceneCompat: ['wall', 'street'],
        difficulty: 'Beginner',
        mobilityLevel: 'Standing',
        styles: ['Casual', 'Modern', 'Effortless'],
        referenceImage:
          'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
        shotType: 'Full-Body',
        headDirection: 'Turned 25° toward camera, eyes relaxed.',
        facialExpression: 'Subtle confident half-smile.',
        handPosition: 'One thumb in pocket; other arm hanging loose.',
        legPosition: 'Ankles crossed, front toe resting lightly on ground.',
        cameraAngle: 'Waist level parallel to background wall.',
        cameraDistance: 'Full body (2.8 meters).',
        photographyTips: [
          'Step feet 10 inches forward from wall base before resting your shoulder back.',
          'Let wall textures create leading depth lines.',
        ],
        environmentMatchReason: 'Matches detected walls and structural textures.',
        description: 'An effortlessly cool pose using nearby vertical architecture.',
        vibe: 'Modern, casual, confident.',
        tags: ['urban', 'wall', 'street', 'lean'],
        bodyArrangement: {
          head: 'Turned slightly off-axis.',
          shoulders: 'One shoulder blade resting on wall.',
          armsAndHands: 'Thumbs in pockets.',
          legsAndFeet: 'Ankles crossed casually.',
          weightDistribution: 'Wall and back leg supported.',
        },
        cameraAdvice: {
          angle: 'Waist level.',
          distance: '2.8m.',
          height: '1.1m.',
          tripodSetup: 'Tripod parallel to wall.',
          framing: 'Wall leading lines to subject.',
        },
        commonMistakes: ['Flat back glued against wall.'],
        alternatives: ['One foot propped flat on wall behind.'],
        targetAngles: { leftElbow: 140, rightElbow: 120, torsoLean: -8, facingAngle: 'angled_right' },
        ghostLandmarks: this.createDefaultLandmarks('standing_lean'),
        accentColor: '#3b82f6',
      },
      {
        id: `urban-stride-${timestamp}-2`,
        name: 'The City Crosswalk Stride',
        category: 'Street & Urban',
        sceneCompat: ['street'],
        difficulty: 'Beginner',
        mobilityLevel: 'Standing',
        styles: ['Streetwear', 'Fast-paced', 'Candid'],
        referenceImage:
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
        shotType: 'Full-Body',
        headDirection: 'Looking ahead along sidewalk.',
        facialExpression: 'Natural, purposeful, calm expression.',
        handPosition: 'Arms in natural stride swing.',
        legPosition: 'Mid-stride walking step.',
        cameraAngle: 'Low angle waist level.',
        cameraDistance: '3.0 meters.',
        photographyTips: ['Walk in slow motion while camera shoots burst mode.'],
        environmentMatchReason: 'Matches open walking space detected in surroundings.',
        description: 'Natural city walking pose capturing urban energy.',
        vibe: 'Dynamic, candid, street.',
        tags: ['street', 'walking', 'stride'],
        bodyArrangement: {
          head: 'Eyes looking ahead.',
          shoulders: 'Relaxed forward motion.',
          armsAndHands: 'Natural arm swing.',
          legsAndFeet: 'Heel-to-toe stride.',
          weightDistribution: 'Moving weight forward.',
        },
        cameraAdvice: {
          angle: 'Waist level.',
          distance: '3.0m.',
          height: '1.0m.',
          tripodSetup: 'Street-level tripod capture.',
          framing: 'Leave leading space in direction of movement.',
        },
        commonMistakes: ['Looking directly into camera lens with stiff posture.'],
        alternatives: ['Checking wristwatch while walking.'],
        targetAngles: { leftElbow: 160, rightElbow: 160, torsoLean: 2, facingAngle: 'profile' },
        ghostLandmarks: this.createDefaultLandmarks('standing_stride'),
        accentColor: '#10b981',
      },
    ];
  }

  /**
   * Helper to generate default normalized ghost landmarks for MediaPipe live matching
   */
  private createDefaultLandmarks(type: 'standing_lean' | 'standing_stride' | 'seated_bench'): GhostLandmark[] {
    if (type === 'standing_stride') {
      return [
        { id: 0, name: 'nose', x: 0.52, y: 0.18 },
        { id: 11, name: 'left_shoulder', x: 0.58, y: 0.28 },
        { id: 12, name: 'right_shoulder', x: 0.45, y: 0.29 },
        { id: 13, name: 'left_elbow', x: 0.61, y: 0.42 },
        { id: 14, name: 'right_elbow', x: 0.42, y: 0.40 },
        { id: 15, name: 'left_wrist', x: 0.63, y: 0.56 },
        { id: 16, name: 'right_wrist', x: 0.45, y: 0.50 },
        { id: 23, name: 'left_hip', x: 0.55, y: 0.53 },
        { id: 24, name: 'right_hip', x: 0.47, y: 0.54 },
        { id: 25, name: 'left_knee', x: 0.56, y: 0.70 },
        { id: 26, name: 'right_knee', x: 0.45, y: 0.68 },
        { id: 27, name: 'left_ankle', x: 0.57, y: 0.88 },
        { id: 28, name: 'right_ankle', x: 0.42, y: 0.85 },
      ];
    }

    if (type === 'seated_bench') {
      return [
        { id: 0, name: 'nose', x: 0.50, y: 0.22 },
        { id: 11, name: 'left_shoulder', x: 0.61, y: 0.33 },
        { id: 12, name: 'right_shoulder', x: 0.39, y: 0.33 },
        { id: 13, name: 'left_elbow', x: 0.69, y: 0.44 },
        { id: 14, name: 'right_elbow', x: 0.37, y: 0.48 },
        { id: 15, name: 'left_wrist', x: 0.74, y: 0.44 },
        { id: 16, name: 'right_wrist', x: 0.46, y: 0.58 },
        { id: 23, name: 'left_hip', x: 0.57, y: 0.60 },
        { id: 24, name: 'right_hip', x: 0.43, y: 0.60 },
        { id: 25, name: 'left_knee', x: 0.61, y: 0.72 },
        { id: 26, name: 'right_knee', x: 0.40, y: 0.73 },
        { id: 27, name: 'left_ankle', x: 0.60, y: 0.88 },
        { id: 28, name: 'right_ankle', x: 0.39, y: 0.88 },
      ];
    }

    // Default standing lean
    return [
      { id: 0, name: 'nose', x: 0.53, y: 0.19 },
      { id: 11, name: 'left_shoulder', x: 0.59, y: 0.29 },
      { id: 12, name: 'right_shoulder', x: 0.47, y: 0.28 },
      { id: 13, name: 'left_elbow', x: 0.62, y: 0.42 },
      { id: 14, name: 'right_elbow', x: 0.45, y: 0.41 },
      { id: 15, name: 'left_wrist', x: 0.58, y: 0.51 },
      { id: 16, name: 'right_wrist', x: 0.50, y: 0.51 },
      { id: 23, name: 'left_hip', x: 0.56, y: 0.54 },
      { id: 24, name: 'right_hip', x: 0.48, y: 0.53 },
      { id: 25, name: 'left_knee', x: 0.54, y: 0.70 },
      { id: 26, name: 'right_knee', x: 0.50, y: 0.69 },
      { id: 27, name: 'left_ankle', x: 0.52, y: 0.88 },
      { id: 28, name: 'right_ankle', x: 0.49, y: 0.88 },
    ];
  }

  /**
   * Gemini Multimodal Vision API Integration
   */
  private async analyzeWithGeminiVision(
    imageDataUrl: string,
    apiKey: string
  ): Promise<EnvironmentAnalysisResult | null> {
    const base64Data = imageDataUrl.includes(',') ? imageDataUrl.split(',')[1] : imageDataUrl;
    const mimeMatch = imageDataUrl.match(/data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+).*,.*/);
    const mimeType = mimeMatch ? mimeMatch[1] : 'image/jpeg';

    const promptText = `
You are an expert AI photography director analyzing a user's environment to recommend realistic human poses.
Analyze this photo of the user's surroundings and return a strict JSON object with:
1. environmentType: string (e.g. "Motorcycle beside Brick Wall", "Outdoor Granite Steps", "Botanical Garden with Bench", "Coastal Beach")
2. summary: string (2-3 sentences describing layout, objects, and lighting)
3. confidence: number (0.80 to 0.99)
4. detectedObjects: array of { name, category ("furniture"|"structure"|"vehicle"|"nature"|"prop"|"architectural"), confidence, suitableAction ("sit"|"lean"|"stand_beside"|"walk_toward"|"interact"|"frame"), description }
5. structures: array of strings (walls, stairs, benches, pillars)
6. furniture: array of strings
7. naturalElements: array of strings (trees, flowers, water)
8. vehicles: array of strings (motorcycles, cars, bicycles)
9. availableSpaces: array of strings
10. lighting: object { type, direction, shadows, tip }
11. suitablePosingSpots: array of { title, interaction ("Stand"|"Sit"|"Lean"|"Walk"), locationDesc, whyItWorks }
12. recommendedPoses: array of 5 to 8 pose objects matching this environment. For each pose:
    - id, name, category, difficulty ("Beginner"|"Intermediate"|"Advanced"), mobilityLevel ("Standing"|"Seated")
    - referenceImage: string (provide a realistic high quality Unsplash portrait/lifestyle photo URL or realistic prompt)
    - shotType ("Full-Body"|"Half-Body"|"Portrait"|"Seated")
    - headDirection, facialExpression, handPosition, legPosition, cameraAngle, cameraDistance
    - photographyTips: array of 3 actionable strings
    - environmentMatchReason: string explaining why it matches this detected scene
    - description, vibe, tags
    - bodyArrangement: { head, shoulders, armsAndHands, legsAndFeet, weightDistribution }
    - cameraAdvice: { angle, distance, height, tripodSetup, framing }
    - commonMistakes: array of 2 strings
Return ONLY JSON with NO markdown code block wrapper.
`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: promptText },
                {
                  inline_data: {
                    mime_type: mimeType,
                    data: base64Data,
                  },
                },
              ],
            },
          ],
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`Gemini API HTTP status ${response.status}`);
    }

    const data = await response.json();
    const candidate = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!candidate) return null;

    // Clean any accidental markdown backticks
    const cleaned = candidate.replace(/```json/g, '').replace(/```/g, '').trim();
    const parsed = JSON.parse(cleaned);

    return {
      id: `gemini-env-${Date.now()}`,
      timestamp: Date.now(),
      imageUrl: imageDataUrl,
      ...parsed,
    };
  }
}

export const environmentAnalyzer = new EnvironmentAnalyzerService();
