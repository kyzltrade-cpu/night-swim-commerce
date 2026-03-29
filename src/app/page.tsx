import React from 'react';

export default function Home() {
  const WALLET_ADDRESS = process.env.NEXT_PUBLIC_SOLANA_WALLET || 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v'; // USDC placeholder if not set
  // Solana Pay specification: solana:<address>?amount=<amount>&spl-token=<token_address>&reference=<ref>
  // Simple link for USDC
  const usdcCheckoutLink = `solana:${WALLET_ADDRESS}?amount=199&spl-token=EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v&label=NIGHT+SWIM+Holographic+Projector`;

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-8">
      <div className="max-w-2xl w-full text-center space-y-8">
        <h1 className="text-5xl font-extrabold tracking-tight">NIGHT SWIM</h1>
        <p className="text-xl text-gray-400">
          Transform your space with the ultimate Holographic Ambient Projector.
        </p>
        
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 shadow-2xl">
          <div className="aspect-video bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-lg mb-6 flex items-center justify-center opacity-80">
            <span className="text-2xl font-bold tracking-widest text-white/50">HOLO VISUALS</span>
          </div>
          
          <h2 className="text-3xl font-bold mb-2">The Abyss Projector</h2>
          <p className="text-gray-400 mb-6">Experience deep-sea and cosmic ambient lighting right in your living room.</p>
          
          <div className="flex items-center justify-between mb-8">
            <span className="text-4xl font-black text-white">$199 <span className="text-lg text-gray-500 font-normal">USDC</span></span>
            <span className="bg-green-500/10 text-green-400 px-3 py-1 rounded-full text-sm font-medium">In Stock</span>
          </div>

          <a 
            href={usdcCheckoutLink}
            className="block w-full bg-white text-black text-center font-bold text-lg py-4 rounded-xl hover:bg-gray-200 transition-colors"
          >
            Buy Now with Solana Pay
          </a>
          <p className="text-xs text-gray-500 mt-4">Zero friction checkout. Ships worldwide.</p>
        </div>
      </div>
    </main>
  );
}
