import { Link } from "react-router";
import type { Route } from "./+types/about";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "このアプリについて - ハッカソンテンプレート" },
    { name: "description", content: "React + React Router + Tailwind + Express.jsテンプレートの詳細" },
  ];
}

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">
            このアプリについて
          </h1>
          
          <div className="prose max-w-none">
            <p className="text-lg text-gray-700 mb-6">
              このアプリケーションは、ハッカソンや開発学習用のシンプルなテンプレートです。
            </p>
            
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">技術スタック</h2>
            <ul className="list-disc pl-6 mb-6 text-gray-700">
              <li><strong>フロントエンド:</strong> React 19 + React Router v7</li>
              <li><strong>スタイリング:</strong> Tailwind CSS</li>
              <li><strong>バックエンド:</strong> Express.js</li>
              <li><strong>開発環境:</strong> Vite + TypeScript</li>
              <li><strong>コンテナ:</strong> Docker + Docker Compose</li>
            </ul>
            
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">主な機能</h2>
            <ul className="list-disc pl-6 mb-6 text-gray-700">
              <li>ローカル状態管理（カウンター機能）</li>
              <li>Express.js APIとの通信（Hello World レベル）</li>
              <li>React Routerによる画面遷移</li>
              <li>レスポンシブなUIデザイン</li>
            </ul>
            
            <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6">
              <p className="text-blue-800">
                <strong>💡 使い方:</strong> このテンプレートをベースに、必要な機能を追加してWebアプリケーションを開発しましょう！
              </p>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <Link
              to="/"
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors"
            >
              ホームに戻る
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}