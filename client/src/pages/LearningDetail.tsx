import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Code2, ArrowLeft, Play, FileText, Clock } from "lucide-react";
import { Link, useRoute, useLocation } from "wouter";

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
      { type: "tutorial", title: "1.SpringBoot概要", duration: "20分" },
      { type: "tutorial", title: "2.ビルドツール（Maven/Gradle）", duration: "20分" },
      { type: "exercise", title: "3.最初のアプリ作成", duration: "30分" },
      { type: "exercise", title: "4.REST API演習", duration: "30分" },
      { type: "exercise", title: "5.Spring MVC演習", duration: "30分" },
      { type: "exercise", title: "6.SprngDI演習", duration: "30分" },
      { type: "exercise", title: "7.Thymeleaf演習", duration: "30分" },
      { type: "exercise", title: "8.REST API演習2", duration: "30分" },
      { type: "exercise", title: "9.Spring Data演習", duration: "30分" },
      { type: "exercise", title: "10.Spring Data演習2", duration: "30分" },
      { type: "exercise", title: "11.SpringValidation演習", duration: "30分" },
      { type: "exercise", title: "12.SpringSequrity演習", duration: "30分" },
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
    id: 6,
    title: "CI/CDパイプライン",
    description: "GitHub Actionsを使用したCI/CDを構築する",
    duration: "360分",
    difficulty: "上級",
    topics: ["GitHub Actions", "自動化", "テスト自動化", "デプロイメント"],
    resources: [
      { type: "tutorial", title: "CI/CD概念", duration: "20分" },
      { type: "tutorial", title: "パイプライン設定", duration: "25分" },
      { type: "exercise", title: "パイプライン実装", duration: "35分" },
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

const getResourceIcon = (type: string) => {
  switch (type) {
    case "video":
      return <Play className="w-5 h-5" />;
    case "tutorial":
      return <BookOpen className="w-5 h-5" />;
    case "exercise":
      return <Code2 className="w-5 h-5" />;
    default:
      return <FileText className="w-5 h-5" />;
  }
};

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

export default function LearningDetail() {
  const [match, params] = useRoute("/learning/:id");
  const [, navigate] = useLocation();
  
  const handleOpenResource = (resourceTitle: string, moduleId?: number) => {
    if (resourceTitle === "Gitセットアップ") {
      navigate("/git-setup-tutorial");
      return;
    }
    if (resourceTitle === "Git入門") {
      navigate("/git-intro-video");
      return;
    }
    if (resourceTitle === "最初のリポジトリ") {
      navigate("/first-repository-exercise");
      return;
    }
    if (resourceTitle === "複数人で作業する") {
      navigate("/collaborative-work-exercise");
      return;
    }
    if (resourceTitle === "1.SpringBoot概要") {
      navigate("/springboot-overview");
      return;
    }
    if (resourceTitle === "2.ビルドツール（Maven/Gradle）") {
      navigate("/build-tools-content");
      return;
    }
    if (resourceTitle === "3.最初のアプリ作成") {
      navigate("/first-springboot-app");
      return;
    }
    if (resourceTitle === "4.REST API演習") {
      navigate("/rest-api-exercise");
      return;
    }
    if (resourceTitle === "5.Spring MVC演習") {
      navigate("/spring-mvc-exercise");
      return;
    }
    if (resourceTitle === "6.SprngDI演習") {
      navigate("/spring-di-exercise");
      return;
    }
    if (resourceTitle === "7.Thymeleaf演習") {
      navigate("/thymeleaf-exercise");
      return;
    }
    if (resourceTitle === "8.REST API演習2") {
      navigate("/rest-api-2-exercise");
      return;
    }
    if (resourceTitle === "9.Spring Data演習") {
      navigate("/spring-data-exercise");
      return;
    }
    if (resourceTitle === "10.Spring Data演習2") {
      navigate("/spring-data-2-exercise");
      return;
    }
    if (resourceTitle === "11.SpringValidation演習") {
      navigate("/spring-validation-exercise");
      return;
    }
    if (resourceTitle === "12.SpringSequrity演習") {
      navigate("/spring-security-exercise");
      return;
    }
    alert(`開く：${resourceTitle}\n\n実際のアプリケーションでは、ビデオ、チュートリアル、または演習コンテンツが開きます。`);
  };
  
  if (!match) {
    return null;
  }

  const moduleId = parseInt(params?.id || "1");
  const module = learningModules.find(m => m.id === moduleId);

  if (!module) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">モジュールが見つかりません</h1>
          <Link href="/learning" className="text-primary hover:underline">
            学習に戻る
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border bg-gradient-to-br from-primary/5 to-transparent py-12">
        <div className="container">
          <Link href="/learning" className="text-sm text-primary hover:underline mb-4 inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> 学習に戻る
          </Link>
          <h1 className="text-4xl font-bold text-foreground mb-4">{module.title}</h1>
          <p className="text-lg text-muted-foreground">{module.description}</p>
        </div>
      </div>

      <div className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Overview Card */}
            <Card className="p-8 mb-8 border-border">
              <h2 className="text-2xl font-bold text-foreground mb-6">モジュール概要</h2>
              
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="p-4 bg-muted/30 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-5 h-5 text-primary" />
                    <span className="text-sm text-muted-foreground">所要時間</span>
                  </div>
                  <p className="text-lg font-bold text-foreground">{module.duration}</p>
                </div>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <BookOpen className="w-5 h-5 text-primary" />
                    <span className="text-sm text-muted-foreground">トピック</span>
                  </div>
                  <p className="text-lg font-bold text-foreground">{module.topics.length}</p>
                </div>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Code2 className="w-5 h-5 text-primary" />
                    <span className="text-sm text-muted-foreground">リソース</span>
                  </div>
                  <p className="text-lg font-bold text-foreground">{module.resources.length}</p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-foreground mb-4">学習トピック</h3>
                <div className="flex flex-wrap gap-2">
                  {module.topics.map((topic, idx) => (
                    <span key={idx} className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </Card>

            {/* Learning Resources */}
            <Card className="p-8 border-border">
              <h2 className="text-2xl font-bold text-foreground mb-6">学習リソース</h2>
              
              <div className="space-y-4">
                {module.resources.map((resource, idx) => (
                  <div key={idx} className="p-4 border border-border rounded-lg hover:bg-muted/30 transition-colors cursor-pointer">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="p-2 bg-primary/10 rounded-lg text-primary">
                          {getResourceIcon(resource.type)}
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">{resource.title}</h4>
                          <p className="text-sm text-muted-foreground capitalize">
                            {resource.type === "video" ? "ビデオ" : resource.type === "tutorial" ? "チュートリアル" : "演習"}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-muted-foreground">{resource.duration}</p>
                        <Button size="sm" variant="ghost" className="mt-2" onClick={() => handleOpenResource(resource.title, module.id)}>
                          開く
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div>
            <Card className="p-6 border-border sticky top-20">
              <div className={`px-4 py-2 rounded-full text-sm font-medium mb-6 ${getDifficultyColor(module.difficulty)} inline-block`}>
                {module.difficulty}
              </div>
              
              <h3 className="text-lg font-bold text-foreground mb-4">学習を開始</h3>
              <p className="text-sm text-muted-foreground mb-6">
                このモジュールは約{module.duration}で完了できます。いつでも一時停止して再開できます。
              </p>
              
              <Button className="w-full mb-3 gap-2" onClick={() => handleOpenResource(`${module.title} - フルモジュール`)}>
                <Play className="w-4 h-4" /> モジュール開始
              </Button>
              
              <Button variant="outline" className="w-full" onClick={() => alert(`${module.title}は後で保存されました！`)}>
                後で保存
              </Button>

              <div className="mt-8 pt-8 border-t border-border">
                <h4 className="font-semibold text-foreground mb-4">進捗</h4>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-muted-foreground">完了度</span>
                      <span className="text-sm font-medium text-foreground">0%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: "0%" }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
