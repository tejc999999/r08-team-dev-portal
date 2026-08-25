import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLocation, Link } from "wouter";

export default function GitIntroVideo() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border bg-gradient-to-br from-primary/5 to-transparent py-12">
        <div className="container">
          <Link href="/learning/1" className="text-sm text-primary hover:underline mb-4 inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> モジュールに戻る
          </Link>
          <h1 className="text-4xl font-bold text-foreground mb-4">Git入門</h1>
          <p className="text-lg text-muted-foreground">Gitの基本概念と使用方法を学ぶビデオチュートリアル</p>
        </div>
      </div>

      <div className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="p-0 border-border overflow-hidden mb-8">
              <div className="aspect-video bg-black">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/6SLMB7BPG9E?si=HAqVBG-KoCh7J0Qp"
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  style={{ border: "none" }}
                />
              </div>
            </Card>

            <Card className="p-8 border-border">
              <h2 className="text-2xl font-bold text-foreground mb-6">ビデオについて</h2>
              <div className="space-y-4">
                <p className="text-muted-foreground">
                  このビデオでは、Gitの基本的な概念と使用方法について学びます。以下のトピックをカバーしています：
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>Gitとは何か</li>
                  <li>リポジトリの概念</li>
                  <li>コミットとブランチ</li>
                  <li>基本的なGitコマンド</li>
                  <li>バージョン管理のベストプラクティス</li>
                </ul>
              </div>
            </Card>
          </div>

          <div>
            <Card className="p-6 border-border sticky top-20">
              <h3 className="text-lg font-bold text-foreground mb-4">学習情報</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">所要時間</p>
                  <p className="text-lg font-semibold text-foreground">約22分</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">難易度</p>
                  <p className="text-lg font-semibold text-foreground">初級</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">コンテンツタイプ</p>
                  <p className="text-lg font-semibold text-foreground">ビデオチュートリアル</p>
                </div>
              </div>


            </Card>
          </div>
        </div>
      </div>

      {/* ナビゲーションボタン */}
      <div className="border-t border-border bg-background py-6">
        <div className="container flex gap-4 justify-center">
          <Button
            variant="outline"
            onClick={() => setLocation("/learning/1")}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            学習ページに戻る
          </Button>
          <Button
            onClick={() => setLocation("/git-setup-tutorial")}
            className="gap-2"
          >
            次のレッスンへ
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
