import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Code2, Users, Zap, ArrowRight, Download } from "lucide-react";
import { useLocation } from "wouter";

export default function Home() {
  const [, navigate] = useLocation();
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Code2 className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg text-foreground">チーム開発技法</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#curriculum" className="text-sm text-muted-foreground hover:text-foreground transition-colors">カリキュラム</a>
            <a href="#resources" className="text-sm text-muted-foreground hover:text-foreground transition-colors">リソース</a>
            <a href="#guide" className="text-sm text-muted-foreground hover:text-foreground transition-colors">ガイド</a>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 to-transparent py-20">
          <div className="container">
            <div className="max-w-3xl">
              <h1 className="text-5xl font-bold text-foreground mb-6 leading-tight">
                AI時代のチーム開発を<span className="text-primary">マスターする</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Git、SpringBoot、自動テスト、そしてAIエージェントを活用したスクラム開発。
                現代のソフトウェア開発に必要な全てを、実践的に学びます。
              </p>
              <div className="flex gap-4">
                <Button size="lg" className="gap-2" onClick={() => navigate('/learning')}>
                  学習を開始 <ArrowRight className="w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" onClick={() => navigate('/curriculum')}>
                  カリキュラムを見る
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Three Pillars Section */}
        <section className="py-20 border-b border-border">
          <div className="container">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">授業の3つのピラー</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Pillar 1: Git & SpringBoot */}
              <Card className="p-8 border-border hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <Code2 className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4">Git & SpringBoot</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  バージョン管理とモダンなWebアプリケーション開発の基礎を習得。実践的なハンズオンを通じて、実務レベルのスキルを身につけます。
                </p>
                <div className="flex items-center text-primary text-sm font-medium gap-1">
                  週1-4 <ArrowRight className="w-4 h-4" />
                </div>
              </Card>

              {/* Pillar 2: Automated Testing & AI */}
              <Card className="p-8 border-border hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4">自動テスト・AI活用</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  JUnit、MockMVC、DBSetupを使った自動テスト。GitHub Copilot、CURSORなどのAIツールを活用した効率的な開発手法を実践します。
                </p>
                <div className="flex items-center text-primary text-sm font-medium gap-1">
                  週5-7 <ArrowRight className="w-4 h-4" />
                </div>
              </Card>

              {/* Pillar 3: Scrum & CI/CD */}
              <Card className="p-8 border-border hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4">スクラム開発・CI/CD</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  GitHub Actionsを使ったCI/CDパイプライン構築。AIエージェントをチームメンバーとして活用したスクラム開発を実践します。
                </p>
                <div className="flex items-center text-primary text-sm font-medium gap-1">
                  週8-15 <ArrowRight className="w-4 h-4" />
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Curriculum Overview */}
        <section id="curriculum" className="py-20 border-b border-border">
          <div className="container">
            <h2 className="text-3xl font-bold text-foreground mb-12">カリキュラム概要</h2>
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="overview">全体構成</TabsTrigger>
                <TabsTrigger value="timeline">タイムライン</TabsTrigger>
                <TabsTrigger value="skills">習得スキル</TabsTrigger>
              </TabsList>
              <TabsContent value="overview" className="mt-8">
                <Card className="p-8 border-border">
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-primary font-bold">前</span>
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground mb-2">前半（週1-7）：技術習得フェーズ</h4>
                        <p className="text-muted-foreground">Git、SpringBoot、自動テスト、AIを活用した開発手法を集中的に学習。ハンズオン形式で実践的なスキルを身につけます。</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-primary font-bold">後</span>
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground mb-2">後半（週8-12）：プロジェクト実践フェーズ</h4>
                        <p className="text-muted-foreground">チームに分かれて、AIエージェントを活用したスクラム開発でシステムを構築。実務に近い環境で、チーム開発の本質を経験します。</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </TabsContent>
              <TabsContent value="timeline" className="mt-8">
                <Card className="p-8 border-border">
                  <p className="text-muted-foreground">タイムラインビューはこちらで確認できます。</p>
                </Card>
              </TabsContent>
              <TabsContent value="skills" className="mt-8">
                <Card className="p-8 border-border">
                  <p className="text-muted-foreground">習得スキルマップはこちらで確認できます。</p>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* Resources Section */}
        <section id="resources" className="py-20 border-b border-border">
          <div className="container">
            <h2 className="text-3xl font-bold text-foreground mb-12">リソースライブラリ</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6 border-border hover:shadow-lg transition-shadow cursor-pointer">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-foreground mb-2">授業スライド</h3>
                    <p className="text-sm text-muted-foreground">全12週分の授業資料</p>
                  </div>
                  <Download className="w-5 h-5 text-primary" />
                </div>
                <Button variant="outline" size="sm" className="w-full">ダウンロード</Button>
              </Card>
              <Card className="p-6 border-border hover:shadow-lg transition-shadow cursor-pointer">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-foreground mb-2">カリキュラム表</h3>
                    <p className="text-sm text-muted-foreground">詳細な学習計画</p>
                  </div>
                  <Download className="w-5 h-5 text-primary" />
                </div>
                <Button variant="outline" size="sm" className="w-full">ダウンロード</Button>
              </Card>
              <Card className="p-6 border-border hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-foreground mb-2">サイトのソースコード</h3>
                    <p className="text-sm text-muted-foreground">HTML・CSS・TypeScriptなどの一式</p>
                  </div>
                  <Download className="w-5 h-5 text-primary" />
                </div>
                <a
                  href="/manus-storage/r08-team-dev-portal-source_0eae162b.zip"
                  download="r08-team-dev-portal-source.zip"
                  className="inline-flex h-9 w-full items-center justify-center rounded-md border border-input bg-background px-3 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  ZIPをダウンロード
                </a>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-primary/5 to-transparent">
          <div className="container text-center">
            <h2 className="text-3xl font-bold text-foreground mb-6">今すぐ学習を開始しましょう</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              AIと共に、次世代のチーム開発エンジニアへ。実践的なスキルと知識を身につけ、未来のソフトウェア開発を切り拓きます。
            </p>
            <Button size="lg" className="gap-2" onClick={() => navigate('/learning')}>
              学習を開始 <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-12">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div>
              <p className="text-sm text-muted-foreground">令和8年度 チーム開発技法 学習ポータル</p>
              <p className="text-xs text-muted-foreground mt-2">© 2026 All rights reserved.</p>
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">プライバシーポリシー</a>
              <a href="#" className="hover:text-foreground transition-colors">お問い合わせ</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
