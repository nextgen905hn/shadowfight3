'use client';
import React, { useState } from 'react';
import { Menu, X, Download, Shield, Star, Users, Gamepad2, Sword, Trophy, Zap } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const Homepage = () => {
  const [activeTab, setActiveTab] = useState('features');

  return (
    <>
    <div className="min-h-screen bg-gradient-to-br from-black via-red-900/20 to-black">
      <Navbar />
      
      {/* Hero Section */}
      <section id="home" className="pt-20 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                Shadow Fight 2 <span className="text-red-500">MOD APK</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
                Unleash Your Inner Warrior with Unlimited Coins, Gems & All Weapons Unlocked
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="flex items-center bg-red-500/20 px-4 py-2 rounded-full">
                <Star className="h-4 w-4 text-yellow-400 mr-2" />
                <span className="text-white">4.8/5 Rating</span>
              </div>
              <div className="flex items-center bg-blue-500/20 px-4 py-2 rounded-full">
                <Download className="h-4 w-4 text-blue-400 mr-2" />
                <span className="text-white">50M+ Downloads</span>
              </div>
              <div className="flex items-center bg-green-500/20 px-4 py-2 rounded-full">
                <Shield className="h-4 w-4 text-green-400 mr-2" />
                <span className="text-white">100% Safe</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center">
                <Download className="h-5 w-5 mr-2" />
                Download MOD APK
              </button>
              <button className="border border-red-500 text-red-400 hover:bg-red-500 hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300">
                Watch Gameplay
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Game Stats */}
      <section className="py-12 px-4 bg-black/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-red-500">52</div>
              <div className="text-gray-400">Weapons</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-blue-500">42</div>
              <div className="text-gray-400">Armor Sets</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-yellow-500">7</div>
              <div className="text-gray-400">Worlds</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-green-500">∞</div>
              <div className="text-gray-400">Resources</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Why Choose Shadow Fight 2 MOD APK?
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Experience the legendary fighting game with enhanced features that transform your gameplay experience completely.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-red-900/20 to-black/40 p-6 rounded-xl border border-red-900/20 hover:border-red-500/40 transition-all duration-300">
              <div className="flex items-center mb-4">
                <Zap className="h-8 w-8 text-yellow-500 mr-3" />
                <h3 className="text-xl font-semibold text-white">Unlimited Coins & Gems</h3>
              </div>
              <p className="text-gray-400">
                Never worry about running out of resources again. Purchase any weapon, armor, or upgrade without limitations. Our MOD provides infinite coins and gems for unlimited shopping sprees.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-900/20 to-black/40 p-6 rounded-xl border border-blue-900/20 hover:border-blue-500/40 transition-all duration-300">
              <div className="flex items-center mb-4">
                <Sword className="h-8 w-8 text-blue-500 mr-3" />
                <h3 className="text-xl font-semibold text-white">All Weapons Unlocked</h3>
              </div>
              <p className="text-gray-400">
                Access every single weapon from the beginning. From legendary swords to mystical staffs, experience the full arsenal without progression barriers or grinding requirements.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-green-900/20 to-black/40 p-6 rounded-xl border border-green-900/20 hover:border-green-500/40 transition-all duration-300">
              <div className="flex items-center mb-4">
                <Shield className="h-8 w-8 text-green-500 mr-3" />
                <h3 className="text-xl font-semibold text-white">Premium Armor Sets</h3>
              </div>
              <p className="text-gray-400">
                Equip the most powerful armor sets instantly. Enhance your defense capabilities and dominate every battle with exclusive premium equipment available from the start.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-900/20 to-black/40 p-6 rounded-xl border border-purple-900/20 hover:border-purple-500/40 transition-all duration-300">
              <div className="flex items-center mb-4">
                <Trophy className="h-8 w-8 text-purple-500 mr-3" />
                <h3 className="text-xl font-semibold text-white">Max Level Characters</h3>
              </div>
              <p className="text-gray-400">
                Start with maximum level characters and skip the grinding. Focus on mastering combat techniques and enjoying the storyline without level restrictions.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-orange-900/20 to-black/40 p-6 rounded-xl border border-orange-900/20 hover:border-orange-500/40 transition-all duration-300">
              <div className="flex items-center mb-4">
                <Gamepad2 className="h-8 w-8 text-orange-500 mr-3" />
                <h3 className="text-xl font-semibold text-white">Enhanced Gameplay</h3>
              </div>
              <p className="text-gray-400">
                Enjoy improved game mechanics, faster loading times, and optimized performance. Experience smoother combat animations and responsive controls for better gameplay.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-pink-900/20 to-black/40 p-6 rounded-xl border border-pink-900/20 hover:border-pink-500/40 transition-all duration-300">
              <div className="flex items-center mb-4">
                <Users className="h-8 w-8 text-pink-500 mr-3" />
                <h3 className="text-xl font-semibold text-white">Ad-Free Experience</h3>
              </div>
              <p className="text-gray-400">
                Play without interruptions from advertisements. Enjoy uninterrupted combat sessions and immersive storyline progression without annoying pop-ups or forced video ads.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Game Overview Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              What Makes Shadow Fight 2 Special?
            </h2>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto">
              Shadow Fight 2 isn't just another fighting game - it's a revolutionary mobile combat experience that has captivated millions of players worldwide. Developed by Nekki, this masterpiece combines classical fighting mechanics with modern RPG elements, creating an unprecedented gaming experience that stands out in the crowded mobile gaming market.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white">Revolutionary Silhouette Art Style</h3>
                <p className="text-gray-400">
                  The game's distinctive visual approach uses silhouette-based character design that creates an incredibly atmospheric and cinematic experience. This artistic choice not only makes the game visually striking but also allows players to focus on the precise timing and fluid combat animations. The minimalist aesthetic enhances the dramatic impact of every battle, making each encounter feel like a scene from an epic martial arts film.
                </p>
                <p className="text-gray-400">
                  Every animation is meticulously crafted to convey power, grace, and intensity. From the subtle movements during idle stance to the explosive special attacks, the visual presentation creates an immersive experience that draws players into the world of shadows and mystical combat.
                </p>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white">Deep Combat Mechanics</h3>
                <p className="text-gray-400">
                  Shadow Fight 2's combat system is built on precision, timing, and strategic thinking. Unlike simple button-mashing games, every move requires careful consideration. The fighting mechanics incorporate realistic physics that affect weapon weight, attack speed, and impact force. Players must master the art of distance management, learning when to attack, defend, or dodge based on their opponent's movements and weapon choice.
                </p>
                <p className="text-gray-400">
                  The game features multiple combat styles including bare-handed martial arts, sword fighting, staff combat, and magical attacks. Each fighting style requires different approaches and strategies, encouraging players to experiment with various combinations to find their preferred combat approach.
                </p>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-red-900/20 to-black/60 p-8 rounded-2xl border border-red-900/30">
              <h3 className="text-2xl font-bold text-white mb-6">Core Game Elements</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="text-white font-semibold mb-2">Weapon Mastery System</h4>
                  <p className="text-gray-400 text-sm">
                    Each weapon category offers unique fighting styles, ranges, and special abilities. Master swords for balanced combat, staffs for extended reach, or nunchucks for rapid combinations.
                  </p>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-2">Magic Integration</h4>
                  <p className="text-gray-400 text-sm">
                    Combine physical combat with mystical powers. Elemental magic adds strategic depth, allowing for devastating combination attacks and defensive capabilities.
                  </p>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-2">Progressive Difficulty</h4>
                  <p className="text-gray-400 text-sm">
                    The game's AI adapts to player skill level, ensuring challenging yet fair encounters. Each opponent introduces new combat patterns and strategies.
                  </p>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-2">Customization Depth</h4>
                  <p className="text-gray-400 text-sm">
                    Thousands of equipment combinations allow for personalized fighting styles. Every piece of gear affects combat performance and visual appearance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gameplay Section */}
      <section id="gameplay" className="py-16 px-4 bg-black/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Master the Art of Combat
            </h2>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto">
              Shadow Fight 2 combines RPG elements with intense fighting mechanics in a visually stunning silhouette-style presentation. The game's depth comes from its intricate combat system that rewards skill, timing, and strategic thinking over mindless button pressing.
            </p>
          </div>
          
          <div className="space-y-16">
            {/* Story and World Building */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-white">Epic Storyline and World Building</h3>
                  <p className="text-gray-400">
                    The narrative of Shadow Fight 2 follows a legendary warrior who accidentally opens the Gate of Shadows, releasing ancient demons into the world and losing his physical form in the process. Now existing as a shadow, the protagonist must embark on a perilous journey to close the gate and restore balance to the world. This quest takes players through seven distinct worlds, each representing different aspects of combat mastery and spiritual growth.
                  </p>
                  <p className="text-gray-400">
                    Each world presents unique environmental challenges, enemy types, and combat scenarios. From the mystical forests of the first world to the technological landscapes of later stages, players experience diverse combat situations that test different aspects of their fighting skills. The progression through these worlds mirrors the character's journey from a fallen warrior to a master of shadow combat.
                  </p>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-white">Advanced Combat System</h3>
                  <p className="text-gray-400">
                    The fighting mechanics in Shadow Fight 2 are built on a foundation of realistic physics and martial arts principles. Every weapon has distinct weight, reach, and speed characteristics that fundamentally change how combat unfolds. Players must understand the strengths and weaknesses of each weapon type to effectively counter different opponent strategies.
                  </p>
                  <p className="text-gray-400">
                    The combat system rewards precision over button mashing. Successful fighters learn to read opponent movements, anticipate attacks, and respond with perfectly timed counters. The game includes advanced techniques like weapon throws, wall jumps, and combination attacks that skilled players can master to gain significant advantages in battle.
                  </p>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-purple-900/20 to-black/60 p-8 rounded-2xl border border-purple-900/30">
                  <h3 className="text-2xl font-bold text-white mb-6">World Progression</h3>
                  <div className="space-y-4">
                    <div className="border-l-2 border-red-500 pl-4">
                      <h4 className="text-white font-semibold">World 1: The Beginning</h4>
                      <p className="text-gray-400 text-sm">Learn basic combat mechanics and weapon fundamentals in mystical forest settings.</p>
                    </div>
                    <div className="border-l-2 border-blue-500 pl-4">
                      <h4 className="text-white font-semibold">World 2-3: Skill Development</h4>
                      <p className="text-gray-400 text-sm">Master intermediate techniques while facing increasingly challenging opponents.</p>
                    </div>
                    <div className="border-l-2 border-green-500 pl-4">
                      <h4 className="text-white font-semibold">World 4-5: Advanced Combat</h4>
                      <p className="text-gray-400 text-sm">Encounter complex enemy patterns and learn advanced magical abilities.</p>
                    </div>
                    <div className="border-l-2 border-yellow-500 pl-4">
                      <h4 className="text-white font-semibold">World 6-7: Master Level</h4>
                      <p className="text-gray-400 text-sm">Face the ultimate challenges and unlock the most powerful equipment and abilities.</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-red-900/20 to-black/60 p-8 rounded-2xl border border-red-900/30">
                  <h3 className="text-2xl font-bold text-white mb-6">Combat Techniques</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-black/40 rounded-lg">
                      <div className="text-red-400 font-semibold">Strikes</div>
                      <div className="text-gray-400 text-sm">Punches, kicks, weapon attacks</div>
                    </div>
                    <div className="text-center p-3 bg-black/40 rounded-lg">
                      <div className="text-blue-400 font-semibold">Defense</div>
                      <div className="text-gray-400 text-sm">Blocks, dodges, counters</div>
                    </div>
                    <div className="text-center p-3 bg-black/40 rounded-lg">
                      <div className="text-green-400 font-semibold">Magic</div>
                      <div className="text-gray-400 text-sm">Elemental powers, special abilities</div>
                    </div>
                    <div className="text-center p-3 bg-black/40 rounded-lg">
                      <div className="text-yellow-400 font-semibold">Combos</div>
                      <div className="text-gray-400 text-sm">Chain attacks, special moves</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Equipment and Customization */}
            <div className="space-y-8">
              <div className="text-center">
                <h3 className="text-3xl font-bold text-white mb-4">Equipment and Customization System</h3>
                <p className="text-gray-400 text-lg max-w-4xl mx-auto">
                  Shadow Fight 2 features one of the most comprehensive equipment systems in mobile gaming. With over 52 unique weapons, 42 armor sets, and countless magical abilities, players can create truly personalized fighting styles that reflect their preferred combat approaches.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-gradient-to-br from-red-900/20 to-black/40 p-6 rounded-xl border border-red-900/20">
                  <h4 className="text-xl font-semibold text-white mb-4">Weapon Categories</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Swords</span>
                      <span className="text-red-400">12 Types</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Staffs</span>
                      <span className="text-blue-400">8 Types</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Nunchucks</span>
                      <span className="text-green-400">6 Types</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Knives</span>
                      <span className="text-yellow-400">9 Types</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Claws</span>
                      <span className="text-purple-400">7 Types</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Special</span>
                      <span className="text-pink-400">10 Types</span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-blue-900/20 to-black/40 p-6 rounded-xl border border-blue-900/20">
                  <h4 className="text-xl font-semibold text-white mb-4">Armor Protection</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Helmets</span>
                      <span className="text-blue-400">14 Designs</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Body Armor</span>
                      <span className="text-green-400">14 Sets</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Leg Guards</span>
                      <span className="text-yellow-400">14 Types</span>
                    </div>
                    <div className="text-center mt-4 p-3 bg-black/40 rounded-lg">
                      <div className="text-white font-semibold">Complete Sets</div>
                      <div className="text-gray-400 text-sm">Bonus effects when worn together</div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-green-900/20 to-black/40 p-6 rounded-xl border border-green-900/20">
                  <h4 className="text-xl font-semibold text-white mb-4">Magical Abilities</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Fire Magic</span>
                      <span className="text-red-400">Burn Effects</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Ice Magic</span>
                      <span className="text-blue-400">Freeze Attacks</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Lightning</span>
                      <span className="text-yellow-400">Shock Damage</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Earth Magic</span>
                      <span className="text-green-400">Stone Shield</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Shadow Arts</span>
                      <span className="text-purple-400">Stealth Moves</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MOD Benefits Deep Dive */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Why Choose the MOD APK Version?
            </h2>
            <p className="text-gray-400 text-lg max-w-4xl mx-auto">
              While the original Shadow Fight 2 is an exceptional game, the MOD APK version eliminates the frustrating grinding and monetization barriers that can interrupt the flow of gameplay. Our modification focuses on enhancing the core experience while maintaining the game's challenging and rewarding combat system.
            </p>
          </div>
          
          <div className="space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-white">Unlimited Resources Revolution</h3>
                <p className="text-gray-400">
                  In the standard version of Shadow Fight 2, players often find themselves stuck waiting for energy to regenerate or grinding for coins to purchase essential equipment upgrades. Our MOD APK completely eliminates these artificial barriers by providing unlimited coins and gems from the moment you start playing.
                </p>
                <p className="text-gray-400">
                  This means you can focus entirely on what makes Shadow Fight 2 truly special - the intense combat, strategic equipment choices, and skill development. Instead of waiting hours for energy or spending real money on resources, you can immediately access any weapon, armor, or upgrade you want to experiment with different fighting styles and strategies.
                </p>
                <p className="text-gray-400">
                  The unlimited resources don't make the game easier - they make it more accessible. You still need to master the combat mechanics, learn enemy patterns, and develop your fighting skills to progress through the challenging encounters that await in each world.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-yellow-900/20 to-black/60 p-8 rounded-2xl border border-yellow-900/30">
                <h3 className="text-2xl font-bold text-white mb-6">Resource Benefits</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-black/40 rounded-lg">
                    <span className="text-gray-300">Unlimited Coins</span>
                    <span className="text-yellow-400 font-bold">∞</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-black/40 rounded-lg">
                    <span className="text-gray-300">Unlimited Gems</span>
                    <span className="text-blue-400 font-bold">∞</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-black/40 rounded-lg">
                    <span className="text-gray-300">Energy System</span>
                    <span className="text-green-400 font-bold">Removed</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-black/40 rounded-lg">
                    <span className="text-gray-300">All Purchases</span>
                    <span className="text-red-400 font-bold">Free</span>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-gradient-to-r from-green-900/20 to-black/40 rounded-lg border border-green-900/30">
                  <p className="text-green-400 text-sm font-semibold mb-2">Instant Access Benefits:</p>
                  <ul className="text-gray-400 text-sm space-y-1">
                    <li>• Experiment with all equipment immediately</li>
                    <li>• Focus on skill development over grinding</li>
                    <li>• No waiting periods or artificial delays</li>
                    <li>• Complete freedom in gameplay approach</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="bg-gradient-to-br from-purple-900/20 to-black/60 p-8 rounded-2xl border border-purple-900/30">
                <h3 className="text-2xl font-bold text-white mb-6">Enhanced Features</h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-white font-semibold mb-2">Unlocked Content</h4>
                    <p className="text-gray-400 text-sm">
                      Access to all weapons, armor sets, and magical abilities from the beginning. No need to complete specific challenges or reach certain levels to unlock equipment.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-2">Ad-Free Experience</h4>
                    <p className="text-gray-400 text-sm">
                      Enjoy uninterrupted gameplay without forced advertisements or promotional content that can break immersion during intense combat sequences.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-2">Performance Optimization</h4>
                    <p className="text-gray-400 text-sm">
                      Enhanced loading times, smoother animations, and reduced battery consumption for extended gaming sessions on any Android device.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-2">Premium Features</h4>
                    <p className="text-gray-400 text-sm">
                      Access to VIP content, exclusive cosmetic options, and advanced customization features typically reserved for paying customers.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-white">Complete Equipment Arsenal</h3>
                <p className="text-gray-400">
                  One of the most significant advantages of the MOD APK is immediate access to Shadow Fight 2's entire arsenal of weapons and equipment. This massive collection includes legendary weapons that would normally require extensive gameplay or in-app purchases to obtain.
                </p>
                <p className="text-gray-400">
                  Every weapon category is fully unlocked, allowing players to experiment with different combat styles from day one. Whether you prefer the balanced approach of sword combat, the extended range of staff fighting, or the rapid combinations possible with nunchucks, you can immediately access and master any fighting style that appeals to you.
                </p>
                <p className="text-gray-400">
                  The armor system is equally comprehensive, with complete sets that provide both protective benefits and visual customization options. Each armor set offers unique stat bonuses and special abilities that can dramatically change your approach to combat encounters.
                </p>
                
                <div className="bg-gradient-to-r from-red-900/20 to-black/40 p-6 rounded-xl border border-red-900/30">
                  <h4 className="text-white font-semibold mb-3">Legendary Equipment Highlights</h4>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="text-center p-2 bg-black/40 rounded">
                      <div className="text-red-400 font-semibold">Blood Reaper</div>
                      <div className="text-gray-400">Mythical Sword</div>
                    </div>
                    <div className="text-center p-2 bg-black/40 rounded">
                      <div className="text-blue-400 font-semibold">Storm Bringer</div>
                      <div className="text-gray-400">Lightning Staff</div>
                    </div>
                    <div className="text-center p-2 bg-black/40 rounded">
                      <div className="text-green-400 font-semibold">Shadow Armor</div>
                      <div className="text-gray-400">Complete Set</div>
                    </div>
                    <div className="text-center p-2 bg-black/40 rounded">
                      <div className="text-yellow-400 font-semibold">Dragon Claws</div>
                      <div className="text-gray-400">Rare Weapons</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
<button>
              <Download className="h-6 w-6 mr-3" />
              Download Now - FREE
            </button>
            
            <p className="text-gray-500 text-sm mt-4">
              * Enable "Unknown Sources" in your device settings before installation
            </p>
          </div>
       
      {/* FAQ Section */}
      <section id="faq" className="py-16 px-4 bg-black/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-400 text-lg">
              Everything you need to know about Shadow Fight 2 MOD APK
            </p>
          </div>
          
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-red-900/20 to-black/40 p-6 rounded-xl border border-red-900/20">
              <h3 className="text-xl font-semibold text-white mb-3">Is Shadow Fight 2 MOD APK safe to download?</h3>
              <p className="text-gray-400">
                Yes, our MOD APK is completely safe and virus-free. We test all files thoroughly before publishing. The modification only affects game resources and doesn't access personal data or system files.
              </p>
            </div>
            
            <div className="bg-gradient-to-r from-blue-900/20 to-black/40 p-6 rounded-xl border border-blue-900/20">
              <h3 className="text-xl font-semibold text-white mb-3">Do I need to root my Android device?</h3>
              <p className="text-gray-400">
                No rooting required! Our MOD APK works on all Android devices without any special modifications. Simply enable "Unknown Sources" in your security settings and install normally.
              </p>
            </div>
            
            <div className="bg-gradient-to-r from-green-900/20 to-black/40 p-6 rounded-xl border border-green-900/20">
              <h3 className="text-xl font-semibold text-white mb-3">Will my progress be saved?</h3>
              <p className="text-gray-400">
                Yes, your game progress is automatically saved locally on your device. However, since this is a modified version, cloud sync may not work with official game servers.
              </p>
            </div>
            
            <div className="bg-gradient-to-r from-purple-900/20 to-black/40 p-6 rounded-xl border border-purple-900/20">
              <h3 className="text-xl font-semibold text-white mb-3">Can I play offline?</h3>
              <p className="text-gray-400">
                Absolutely! Shadow Fight 2 MOD APK works completely offline. You don't need an internet connection to enjoy the full game experience, making it perfect for travel or limited connectivity situations.
              </p>
            </div>
            
            <div className="bg-gradient-to-r from-orange-900/20 to-black/40 p-6 rounded-xl border border-orange-900/20">
              <h3 className="text-xl font-semibold text-white mb-3">How do I install the MOD APK?</h3>
              <p className="text-gray-400">
                Download the APK file, enable "Unknown Sources" in Android settings, locate the downloaded file, tap to install, and launch the game. The installation process takes just a few minutes.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    
    </>
    
  );
};

export default Homepage;