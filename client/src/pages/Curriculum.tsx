import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, BookOpen, AlertCircle, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

const curriculumWeeks = [
    {"week": 1, "title": "チーム開発基礎", "topics": ["アジャイル", "スクラム", "環境構築", "DevOps"], "hours": 360, "phase": 1},
    {"week": 2, "title": "Git・GitHub 基礎", "topics": ["Git基本", "GitHub設定", "ブランチ", "コミット"], "hours": 360, "phase": 1},
    {"week": 3, "title": "Git・GitHub 応用", "topics": ["プルリクエスト", "コードレビュー", "マージ", "コンフリクト解決"], "hours": 360, "phase": 1},
    {"week": 4, "title": "SpringBoot 基礎", "topics": ["フレームワーク", "MVC", "ビルドツール", "Maven設定"], "hours": 360, "phase": 1},
    {"week": 5, "title": "SpringBoot 開発1", "topics": ["最初のアプリ", "REST API", "MVC演習", "DI演習"], "hours": 360, "phase": 1},
    {"week": 6, "title": "SpringBoot 開発2", "topics": ["Thymeleaf", "REST API2", "Spring Data", "Validation"], "hours": 360, "phase": 1},
    {"week": 7, "title": "自動テスト・AI活用", "topics": ["JUnit", "MockMVC", "DBSetup", "CURSOR"], "hours": 360, "phase": 1},
    {"week": 8, "title": "スプリント0 計画", "topics": ["スクラム基礎", "スプリント計画", "CI/CD概念", "GitHub Actions"], "hours": 360, "phase": 2},
    {"week": 9, "title": "スプリント0 実行", "topics": ["パイプライン設定", "テスト自動化", "デプロイメント", "AI支援"], "hours": 360, "phase": 2},
    {"week": 10, "title": "スプリント1 計画", "topics": ["バックログ", "ユーザーストーリー", "見積もり", "AI活用"], "hours": 360, "phase": 2},
    {"week": 11, "title": "スプリント1 実行", "topics": ["開発", "テスト", "レビュー", "統合"], "hours": 360, "phase": 2},
    {"week": 12, "title": "スプリント2 計画", "topics": ["バックログ", "ユーザーストーリー", "見積もり", "AI活用"], "hours": 360, "phase": 2},
    {"week": 13, "title": "スプリント2 実行", "topics": ["開発", "テスト", "レビュー", "統合"], "hours": 360, "phase": 2},
    {"week": 14, "title": "スプリント3 計画", "topics": ["バックログ", "ユーザーストーリー", "見積もり", "AI活用"], "hours": 360, "phase": 2},
    {"week": 15, "title": "スプリント3 実行・最終発表", "topics": ["開発", "テスト", "プレゼンテーション", "レトロスペクティブ"], "hours": 360, "phase": 2},
];

const phases = [
    {
        id: 1,
        name: "フェーズ1：技術習得",
        description: "Git、SpringBoot、自動テスト、AIツールの基本を学ぶ",
        weeks: "第1～7週",
        status: "upcoming",
        progress: 0,
        color: "bg-blue-100",
        textColor: "text-blue-800"
    },
    {
        id: 2,
        name: "フェーズ2：スクラム開発",
        description: "4つのスプリントを通じてチーム開発を実践する",
        weeks: "第8～15週",
        status: "upcoming",
        progress: 0,
        color: "bg-green-100",
        textColor: "text-green-800"
    }
];

const sprints = [
    {
        id: 1,
        name: "スプリント0",
        description: "CI/CDパイプライン構築と開発環境の整備",
        weeks: "第8～9週",
        status: "upcoming",
        progress: 0,
        color: "bg-orange-100",
        textColor: "text-orange-800"
    },
    {
        id: 2,
        name: "スプリント1",
        description: "基本機能の開発と実装",
        weeks: "第10～11週",
        status: "upcoming",
        progress: 0,
        color: "bg-purple-100",
        textColor: "text-purple-800"
    },
    {
        id: 3,
        name: "スプリント2",
        description: "機能拡張と品質向上",
        weeks: "第12～13週",
        status: "upcoming",
        progress: 0,
        color: "bg-indigo-100",
        textColor: "text-indigo-800"
    },
    {
        id: 4,
        name: "スプリント3",
        description: "最終調整とプレゼンテーション",
        weeks: "第14～15週",
        status: "upcoming",
        progress: 0,
        color: "bg-cyan-100",
        textColor: "text-cyan-800"
    }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "completed":
      return "bg-green-100 text-green-800";
    case "in-progress":
      return "bg-blue-100 text-blue-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

const getStatusLabel = (status: string) => {
  switch (status) {
    case "completed":
      return "完了";
    case "in-progress":
      return "進行中";
    default:
      return "予定";
  }
};

export default function Curriculum() {
  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border bg-gradient-to-br from-primary/5 to-transparent py-12">
        <div className="container">
          <Link href="/" className="text-sm text-primary hover:underline mb-4 inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> ホームに戻る
          </Link>
          <h1 className="text-4xl font-bold text-foreground mb-4">カリキュラム詳細</h1>
          <p className="text-lg text-muted-foreground">15週間の学習計画（週4コマ、合計60コマ）</p>
        </div>
      </div>

      <div className="container py-12">
        {/* Learning Phase Timeline Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-8">学習フェーズ</h2>
          <div className="space-y-4">
            {phases.map((phase) => (
              <Card key={phase.id} className={`p-6 border-2 ${phase.color}`}>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className={`text-lg font-bold ${phase.textColor} mb-1`}>{phase.name}</h3>
                    <p className="text-sm text-gray-700">{phase.description}</p>
                  </div>
                  <Badge className={getStatusColor(phase.status)}>
                    {getStatusLabel(phase.status)}
                  </Badge>
                </div>
                
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">{phase.weeks}</span>
                    <span className="text-sm font-medium text-gray-700">{phase.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all ${phase.textColor.replace('text-', 'bg-')}`}
                      style={{ width: `${phase.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <AlertCircle className="w-4 h-4" />
                  <span>{phase.id === 1 ? '7週間、28コマ' : '8週間、32コマ'}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Sprint Timeline Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-8">スプリント計画（フェーズ2）</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sprints.map((sprint) => (
              <Card key={sprint.id} className={`p-6 border-2 ${sprint.color}`}>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className={`text-lg font-bold ${sprint.textColor} mb-1`}>{sprint.name}</h3>
                    <p className="text-sm text-gray-700">{sprint.description}</p>
                  </div>
                  <Badge className={getStatusColor(sprint.status)}>
                    {getStatusLabel(sprint.status)}
                  </Badge>
                </div>
                
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">{sprint.weeks}</span>
                    <span className="text-sm font-medium text-gray-700">{sprint.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all ${sprint.textColor.replace('text-', 'bg-')}`}
                      style={{ width: `${sprint.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <AlertCircle className="w-4 h-4" />
                  <span>2週間、8コマ</span>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Weekly Details Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-8">週別スケジュール</h2>
          <div className="space-y-6">
            {curriculumWeeks.map((week) => (
              <Card key={week.week} className="p-6 border-border hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <span className="text-primary font-bold text-lg">第{week.week}週</span>
                      </div>
                      <h3 className="text-xl font-bold text-foreground">{week.title}</h3>
                    </div>
                  </div>
                  <Badge className={getStatusColor("upcoming")}>
                    {getStatusLabel("upcoming")}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">360分（4コマ × 90分）</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <BookOpen className="w-4 h-4" />
                    <span className="text-sm">{week.topics.length}個のトピック</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {week.topics.map((topic, idx) => (
                    <Badge key={idx} variant="outline">
                      {topic}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 border-t border-border">
          <Card className="p-6 border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">総時間</p>
                <p className="text-3xl font-bold text-foreground">5,400</p>
                <p className="text-xs text-muted-foreground mt-1">60コマ × 90分</p>
              </div>
              <Clock className="w-12 h-12 text-primary/20" />
            </div>
          </Card>

          <Card className="p-6 border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">期間</p>
                <p className="text-3xl font-bold text-foreground">15</p>
                <p className="text-xs text-muted-foreground mt-1">週間</p>
              </div>
              <BookOpen className="w-12 h-12 text-primary/20" />
            </div>
          </Card>

          <Card className="p-6 border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">スプリント</p>
                <p className="text-3xl font-bold text-foreground">4</p>
                <p className="text-xs text-muted-foreground mt-1">スプリント</p>
              </div>
              <CheckCircle2 className="w-12 h-12 text-primary/20" />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
