import React from 'react';
import { Bluetooth, Battery, ShieldCheck, Music, Mic, Wifi } from 'lucide-react';
import { ProductFeature } from '../types';

const featureList: ProductFeature[] = [
  {
    title: "Active Noise Cancellation",
    description: "Silence the world with ANC Pro 2.0. Adaptive algorithms eliminate up to 40dB of ambient noise.",
    iconName: "ShieldCheck"
  },
  {
    title: "40-Hour Battery",
    description: "Listen for days. Get 4 hours of playback from just a 10-minute quick charge.",
    iconName: "Battery"
  },
  {
    title: "Spatial Audio",
    description: "360-degree soundstage that tracks your head movement for a theater-like experience.",
    iconName: "Music"
  },
  {
    title: "Crystal Clear Calls",
    description: "6 beamforming microphones isolate your voice from wind and background chatter.",
    iconName: "Mic"
  },
  {
    title: "Seamless Connectivity",
    description: "Bluetooth 5.3 with multi-point allows you to switch between devices instantly.",
    iconName: "Bluetooth"
  },
  {
    title: "Low Latency Mode",
    description: "Gaming grade 20ms latency for perfect audio-video synchronization.",
    iconName: "Wifi"
  }
];

const getIcon = (name: string) => {
  switch (name) {
    case 'ShieldCheck': return <ShieldCheck className="h-6 w-6" />;
    case 'Battery': return <Battery className="h-6 w-6" />;
    case 'Music': return <Music className="h-6 w-6" />;
    case 'Mic': return <Mic className="h-6 w-6" />;
    case 'Bluetooth': return <Bluetooth className="h-6 w-6" />;
    case 'Wifi': return <Wifi className="h-6 w-6" />;
    default: return <Music className="h-6 w-6" />;
  }
};

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-aura-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base text-aura-accent font-semibold tracking-wide uppercase">Features</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
            Everything you need. Nothing you don't.
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-400 mx-auto">
            Meticulously engineered for the discerning audiophile and the everyday commuter.
          </p>
        </div>

        <div className="mt-16">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featureList.map((feature) => (
              <div key={feature.title} className="pt-6">
                <div className="flow-root bg-aura-black rounded-lg px-6 pb-8 h-full border border-white/5 hover:border-aura-accent/50 transition-colors duration-300">
                  <div className="-mt-6">
                    <div>
                      <span className="inline-flex items-center justify-center p-3 bg-aura-accent rounded-md shadow-lg">
                        {getIcon(feature.iconName)}
                      </span>
                    </div>
                    <h3 className="mt-8 text-lg font-medium text-white tracking-tight">{feature.title}</h3>
                    <p className="mt-5 text-base text-gray-400">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};