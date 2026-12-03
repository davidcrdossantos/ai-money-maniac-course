"use client";

import { motion } from "framer-motion";
import { Zap, Target, Lightbulb, Receipt, Scale, Youtube } from "lucide-react";
import { KitSignupBox } from "@/components/kit-signup-box";

export default function AboutPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-600 rounded-2xl mb-6">
            <Zap className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            About <span className="text-green-400">AI Money Maniac</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            I test what you can actually build and sell with AI, and show what it cost, what needed fixing and what I would charge.
          </p>
        </motion.div>

        {/* Mission Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-16"
        >
          <div className="bg-gray-800/50 rounded-2xl p-8 border border-gray-700/50">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Target className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">What this site is for</h2>
                <p className="text-gray-400">
                  There is a lot of noise about making money with AI. This site cuts it down to one question: could you build this and sell it to a real client? I show the build, the real cost and the price I would quote, including the parts that did not work.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* How I work */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold text-white mb-8 text-center">How I work</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
              <Lightbulb className="w-10 h-10 text-yellow-400 mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">Practical builds</h3>
              <p className="text-gray-400 text-sm">Real builds for real use cases, start to finish, so you can follow the same steps.</p>
            </div>
            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
              <Receipt className="w-10 h-10 text-green-400 mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">Real costs</h3>
              <p className="text-gray-400 text-sm">Tool costs, hours and the fixes that were needed. Not the free-trial version of the numbers.</p>
            </div>
            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
              <Scale className="w-10 h-10 text-blue-400 mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">Labeled sponsorships</h3>
              <p className="text-gray-400 text-sm">Some videos are sponsored by tool companies. Sponsored content is always labeled as sponsored.</p>
            </div>
          </div>
        </motion.div>

        {/* YouTube Channel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-16"
        >
          <div className="bg-gradient-to-r from-red-500/20 to-red-600/20 rounded-2xl p-8 border border-red-500/30">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-16 h-16 bg-red-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <Youtube className="w-8 h-8 text-white" />
              </div>
              <div className="text-center md:text-left">
                <h2 className="text-2xl font-bold text-white mb-2">Watch on YouTube</h2>
                <p className="text-gray-400 mb-4">
                  Full builds and tool tests on the AI Money Maniac channel.
                </p>
                <a
                  href="https://www.youtube.com/@AI-MoneyManiac"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition-all"
                >
                  <Youtube className="w-5 h-5" />
                  Visit the channel
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Free kit */}
        <KitSignupBox formLocation="about" />
      </div>
    </div>
  );
}