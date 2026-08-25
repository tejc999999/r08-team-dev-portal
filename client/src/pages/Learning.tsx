import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Code2, Users, Zap, ArrowRight, Play, Download, FileText } from "lucide-react";
import { Link, useLocation } from "wouter";

const learningModules = [
  {
    id: 1,
    title: "Git基礎",
    description: "Gitを使用したバージョン管理の基本を学ぶ",
    duration: "360分",
    difficulty: "初級",
    topics: ["リポジトリ", "コミット", "ブランチ", "マージ"],
    resources: [
      { type: "video", title: "Git入門", duration: "約22分" },
      { type: "tutorial", title: "Gitセットアップ", duration: "20分" },
      { type: "exercise", title: "最初のリポジトリ", duration: "30分" },
      { type: "exercise", title: "複数人で作業する", duration: "45分" },
    ]
  },
  {
    id: 2,
    title: "SpringBoot基礎",
    description: "SpringBootフレームワークの基本を習得する",
    duration: "360分",
    difficulty: "初級",
    topics: ["フレームワーク", "MVC", "ビルドツール", "Maven設定"],
    resources: [
      { type: "tutorial", title: "SpringBoot概要", duration: "20分" },
      { type: "tutorial", title: "ビルドツール（Maven/Gradle）", duration: "20分" },
      { type: "exercise", title: "最初のアプリ作成", duration: "30分" },
      { type: "exercise", title: "REST API演習", duration: "30分" },
      { type: "exercise", title: "Spring MVC演習", duration: "30分" },
      { type: "exercise", title: "SpringDI演習", duration: "30分" },
      { type: "exercise", title: "Thymeleaf演習", duration: "30分" },
      { type: "exercise", title: "REST API演習2", duration: "30分" },
      { type: "exercise", title: "Spring Data演習", duration: "30分" },
      { type: "exercise", title: "SpringValidation演習", duration: "30分" },
      { type: "exercise", title: "SpringSecurity演習", duration: "30分" },
    ]
  },
  {
    id: 3,
    title: "自動テスト（JUnit）",
    description: "JUnitを使用したユニットテストを作成する",
    duration: "360分",
    difficulty: "中級",
    topics: ["JUnit", "アサーション", "テストケース", "ブラックボックステスト"],
    resources: [
      { type: "tutorial", title: "テスト概念", duration: "20分" },
      { type: "tutorial", title: "テスト作成", duration: "25分" },
      { type: "exercise", title: "テスト実装", duration: "35分" },
    ]
  },
  {
    id: 4,
    title: "自動テスト（MockMVC/DBSetUp）",
    description: "MockMVCとDBSetupを使用した統合テストを作成する",
    duration: "360分",
    difficulty: "中級",
    topics: ["MockMVC", "DBSetup", "FLYWAY", "認証テスト"],
    resources: [
      { type: "tutorial", title: "テスト概念", duration: "20分" },
      { type: "tutorial", title: "テスト作成", duration: "25分" },
      { type: "exercise", title: "テスト実装", duration: "35分" },
    ]
  },
  {
    id: 5,
    title: "AI活用開発",
    description: "CURSORを使用したAI支援開発を実践する",
    duration: "360分",
    difficulty: "中級",
    topics: ["CURSOR", "AI支援", "プロンプトエンジニアリング", "効率的開発"],
    resources: [
      { type: "tutorial", title: "AIツール概要", duration: "20分" },
      { type: "tutorial", title: "CURSOR使用方法", duration: "25分" },
      { type: "exercise", title: "AI支援コーディング", duration: "35分" },
    ]
  },
  {
    id: 7,
    title: "スクラム開発",
    description: "スクラムフレームワークと4つのスプリントを実践する",
    duration: "1440分",
    difficulty: "上級",
    topics: ["スクラム基礎", "スプリント計画", "デイリースタンドアップ", "レトロスペクティブ"],
    resources: [
      { type: "tutorial", title: "スクラムフレームワーク", duration: "20分" },
      { type: "tutorial", title: "スプリント計画", duration: "25分" },
      { type: "exercise", title: "スプリント0（8-9週）", duration: "360分" },
      { type: "exercise", title: "スプリント1（10-11週）", duration: "360分" },
      { type: "exercise", title: "スプリント2（12-13週）", duration: "360分" },
      { type: "exercise", title: "スプリント3（14-15週）", duration: "360分" },
    ]
  },
];

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case "初級":
      return "bg-green-100 text-green-800";
    case "中級":
      return "bg-yellow-100 text-yellow-800";
    case "上級":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

const getResourceIcon = (type: string) => {
  switch (type) {
    case "video":
      return <Play className="w-4 h-4" />;
    case "tutorial":
      return <BookOpen className="w-4 h-4" />;
    case "exercise":
      return <Code2 className="w-4 h-4" />;
    default:
      return <FileText className="w-4 h-4" />;
  }
};

export default function Learning() {
  const [, navigate] = useLocation();
  
  const handleStartLearning = (moduleId: number) => {
    navigate(`/learning/${moduleId}`);
  };
  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border bg-gradient-to-br from-primary/5 to-transparent py-12">
        <div className="container">
          <Link href="/" className="text-sm text-primary hover:underline mb-4 inline-block">
            ← ホームに戻る
          </Link>
          <h1 className="text-4xl font-bold text-foreground mb-4">学習コンテンツ</h1>
          <p className="text-lg text-muted-foreground">チーム開発をマスターするためのインタラクティブなチュートリアル、演習、リソース。</p>
        </div>
      </div>

      <div className="container py-12">
        <div className="space-y-6">
          {learningModules.map((module) => (
            <Card key={module.id} className="p-8 border-border hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Code2 className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-foreground">{module.title}</h3>
                      <p className="text-muted-foreground">{module.description}</p>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="inline-block mb-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(module.difficulty)}`}>
                      {module.difficulty}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span className="text-sm">所要時間：{module.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span className="text-sm">{module.topics.length}個のトピック</span>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-sm font-semibold text-foreground mb-3">学習トピック：</p>
                <div className="flex flex-wrap gap-2">
                  {module.topics.map((topic, idx) => (
                    <span key={idx} className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm">
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <p className="text-sm font-semibold text-foreground mb-3">学習リソース：</p>
                <div className="space-y-2">
                  {module.resources.map((resource, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                      <div className="flex items-center gap-3">
                        {getResourceIcon(resource.type)}
                        <span className="text-sm text-foreground">{resource.title}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">{resource.duration}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <Button className="gap-2" onClick={() => handleStartLearning(module.id)}>
                  学習を開始 <ArrowRight className="w-4 h-4" />
                </Button>
                <Button variant="outline" className="gap-2">
                  <Download className="w-4 h-4" /> 教材をダウンロード
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 pt-12 border-t border-border">
          <Card className="p-8 bg-gradient-to-br from-primary/5 to-transparent border-border">
            <h2 className="text-2xl font-bold text-foreground mb-4">ヘルプが必要ですか？</h2>
            <p className="text-muted-foreground mb-6">
              学習モジュールについて質問がある場合は、遠慮なく講師に連絡するか、コミュニティフォーラムに参加してください。
            </p>
            <Button variant="outline">サポートに連絡</Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
