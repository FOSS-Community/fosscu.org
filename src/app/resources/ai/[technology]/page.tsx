"use client";
import { use } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BackgroundLines } from "@/components/ui/background-lines";
import { FloatingNav } from "@/components/ui/floating-navbar";
import { Footer } from "@/components/Footer";

import pythonData from "@/data/resources/ai/python.json";
import mathData from "@/data/resources/ai/math.json";
import numpyPandasData from "@/data/resources/ai/numpy-pandas.json";
import scikitLearnData from "@/data/resources/ai/scikit-learn.json";
import pytorchData from "@/data/resources/ai/pytorch.json";
import tensorflowData from "@/data/resources/ai/tensorflow.json";
import llmsData from "@/data/resources/ai/llms.json";
import mlopsData from "@/data/resources/ai/mlops.json";

interface ResourceItem {
  superehead?: string;
  head: string;
  para1?: string;
  para2?: string;
  para3?: string;
  link?: string;
  videoLink?: string;
}

const resourcesMap: Record<string, { data: ResourceItem[]; title: string }> = {
  python: { data: pythonData, title: "Python" },
  math: { data: mathData, title: "Math & Statistics" },
  "numpy-pandas": { data: numpyPandasData, title: "NumPy & Pandas" },
  "scikit-learn": { data: scikitLearnData, title: "Scikit-learn" },
  pytorch: { data: pytorchData, title: "PyTorch" },
  tensorflow: { data: tensorflowData, title: "TensorFlow" },
  llms: { data: llmsData, title: "Hugging Face & LLMs" },
  mlops: { data: mlopsData, title: "MLOps" },
};

export default function AITechnologyResources({
  params,
}: {
  params: Promise<{ technology: string }>;
}) {
  const { technology } = use(params);
  const resource = resourcesMap[technology];

  if (!resource) {
    return (
      <div className="min-h-screen w-full bg-black/[0.96] flex items-center justify-center">
        <div className="text-white text-center">
          <h1 className="text-4xl font-bold mb-4">Resource Not Found</h1>
          <p className="text-gray-400 mb-8">
            The requested resource could not be found.
          </p>
          <Link
            href="/resources/ai"
            className="text-emerald-400 hover:text-emerald-300"
          >
            ← Back to AI &amp; ML Resources
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-black/[0.96] antialiased relative overflow-hidden">
      <FloatingNav />
      <div className="absolute inset-0 z-[1] pointer-events-none">
        <BackgroundLines className="h-full bg-transparent">
          <></>
        </BackgroundLines>
      </div>

      <div className="relative z-[3] pt-40 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-7xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 mb-6">
              {resource.title}
            </h1>
            <Link
              href="/resources/ai"
              className="text-sm text-neutral-400 hover:text-white transition-colors"
            >
              ← Back to AI &amp; ML Path
            </Link>
          </motion.div>

          <div className="space-y-8">
            {resource.data.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative p-1 rounded-xl backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-500"
              >
                <div className="relative bg-black/40 rounded-lg p-8">
                  {item.superehead && (
                    <p className="text-sm text-emerald-400 mb-2">
                      {item.superehead}
                    </p>
                  )}
                  <h2 className="text-2xl font-semibold text-white mb-4">
                    {item.head}
                  </h2>

                  <div className="space-y-4 text-gray-300">
                    {item.para1 && <p>{item.para1}</p>}
                    {item.para2 && <p>{item.para2}</p>}
                    {item.para3 && <p>{item.para3}</p>}
                  </div>

                  <div className="mt-6 space-y-4">
                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block px-6 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white transition-colors duration-200"
                      >
                        View Resource
                      </a>
                    )}

                    {item.videoLink && (
                      <div className="relative pt-[56.25%] w-full mt-6">
                        <iframe
                          src={item.videoLink}
                          className="absolute top-0 left-0 w-full h-full rounded-lg"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
