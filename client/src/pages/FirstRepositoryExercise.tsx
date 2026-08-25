import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Copy, Check, ArrowRight } from "lucide-react";
import { useLocation, Link } from "wouter";
import { useState } from "react";

export default function FirstRepositoryExercise() {
  const [, setLocation] = useLocation();
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const steps = [
    {
      title: "ステップ1：ローカルでプロジェクトフォルダを作成",
      description: "まず、ローカルマシンにプロジェクト用のフォルダを作成します。",
      commands: [
        { label: "フォルダを作成", cmd: "mkdir my-first-project" },
        { label: "フォルダに移動", cmd: "cd my-first-project" },
      ],
    },
    {
      title: "ステップ2：Gitリポジトリを初期化",
      description: "ローカルフォルダをGitリポジトリに変換します。",
      commands: [
        { label: "Gitリポジトリを初期化", cmd: "git init" },
      ],
    },
    {
      title: "ステップ3：最初のファイルを作成",
      description: "README.mdファイルを作成します。このファイルはプロジェクトの説明を記載します。",
      commands: [
        { label: "README.mdを作成（Windowsの場合）", cmd: "echo # My First Project > README.md" },
        { label: "README.mdを作成（Mac/Linuxの場合）", cmd: "echo '# My First Project' > README.md" },
      ],
      fileContent: {
        filename: "README.md",
        content: `# My First Project

このプロジェクトはGitの学習用プロジェクトです。

## 説明
このファイルはGitのバージョン管理を学ぶために作成されました。

## 作成日
2026年3月11日`,
      },
    },
    {
      title: "ステップ4：ファイルをステージングエリアに追加",
      description: "作成したファイルをGitのステージングエリアに追加します。",
      commands: [
        { label: "すべてのファイルを追加", cmd: "git add ." },
        { label: "特定のファイルのみ追加", cmd: "git add README.md" },
      ],
    },
    {
      title: "ステップ5：最初のコミットを作成",
      description: "ステージングエリアのファイルをコミットします。コミットメッセージは変更内容を説明する短い文章です。",
      commands: [
        { label: "コミットを作成", cmd: 'git commit -m "Initial commit: Add README.md"' },
      ],

    },
    {
      title: "ステップ6：GitHubのリモートリポジトリをローカルに接続",
      description: "GitHubで作成したリモートリポジトリをローカルリポジトリに接続します。",
      commands: [
        { label: "リモートリポジトリを追加", cmd: "git remote add origin https://github.com/your-username/my-first-project.git" },
        { label: "リモートリポジトリを確認", cmd: "git remote -v" },
      ],
      note: "your-usernameはあなたのGitHubユーザー名に置き換えてください。",
    },
    {
      title: "ステップ7：ローカルのコミットをGitHubにプッシュ",
      description: "ローカルリポジトリの変更をGitHubのリモートリポジトリにアップロードします。",
      commands: [
        { label: "mainブランチにプッシュ", cmd: "git push -u origin main" },
      ],
      note: "初回のプッシュ時は-u オプションを使用して、ブランチの追跡設定を行います。",
    },
    {
      title: "ステップ8：ファイルを編集して変更を確認",
      description: "README.mdファイルを編集して、変更をGitHubに反映させます。",
      commands: [
        { label: "ファイルを編集（テキストエディタで開く）", cmd: "notepad README.md" },
      ],
      fileContent: {
        filename: "README.md（編集後）",
        content: `# My First Project

このプロジェクトはGitの学習用プロジェクトです。

## 説明
このファイルはGitのバージョン管理を学ぶために作成されました。

## 作成日
2026年3月11日

## 更新内容
- ファイルの編集方法を学習
- Gitのコミット機能を確認
- リモートリポジトリへのプッシュを実行`,
      },
    },
    {
      title: "ステップ9：編集内容をステージングしてコミット",
      description: "編集したファイルをステージングしてコミットします。",
      commands: [
        { label: "変更を確認", cmd: "git status" },
        { label: "ファイルをステージング", cmd: "git add README.md" },
        { label: "コミットを作成", cmd: 'git commit -m "Update README.md with additional information"' },
      ],
    },
    {
      title: "ステップ10：編集内容をGitHubにプッシュ",
      description: "編集したファイルをGitHubにアップロードします。",
      commands: [
        { label: "プッシュ", cmd: "git push" },
      ],
      note: "2回目以降のプッシュは、-u オプションなしで実行できます。",
    },
    {
      title: "ステップ11：GitHubで変更を確認",
      description: "GitHubのウェブサイトで、プッシュした変更が反映されていることを確認します。",
      commands: [
        { label: "GitHubにアクセス", cmd: "https://github.com/your-username/my-first-project" },
      ],
      note: "GitHubのリポジトリページでREADME.mdの更新内容が表示されていることを確認してください。",
    },
    {
      title: "ステップ12：ローカルで編集内容を取り消して1つ前のバージョンに戻す",
      description: "Gitを使用して、ローカルの編集内容を取り消し、1つ前のバージョンに戻します。",
      commands: [
        { label: "コミット履歴を確認", cmd: "git log --oneline" },
        { label: "1つ前のコミットに戻す（HEADを移動）", cmd: "git reset --hard HEAD~1" },
      ],
      note: "git reset --hard は、ローカルの変更をすべて破棄します。注意して使用してください。",
    },
    {
      title: "ステップ13：リモートリポジトリも1つ前のバージョンに戻す",
      description: "GitHubのリモートリポジトリも、ローカルと同じバージョンに戻します。",
      commands: [
        { label: "強制的にプッシュ（リモートを上書き）", cmd: "git push --force origin main" },
      ],
      warning: "git push --force は、リモートリポジトリの履歴を変更します。チーム開発では使用に注意が必要です。",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border bg-gradient-to-br from-primary/5 to-transparent py-12">
        <div className="container">
          <Link href="/learning/1" className="text-sm text-primary hover:underline mb-4 inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> モジュールに戻る
          </Link>
          <h1 className="text-4xl font-bold text-foreground mb-4">最初のリポジトリ</h1>
          <p className="text-lg text-muted-foreground">ローカルでファイルを作成してGitHubにプッシュし、編集・バージョン管理を学ぶ演習</p>
        </div>
      </div>

      <div className="container py-12">
        <div className="space-y-8">
          {steps.map((step, stepIndex) => (
            <Card key={stepIndex} className="p-8 border-border">
              <h2 className="text-2xl font-bold text-foreground mb-4">{step.title}</h2>
              <p className="text-muted-foreground mb-6">{step.description}</p>

              <div className="space-y-4 mb-6">
                {step.commands.map((cmd, cmdIndex) => (
                  <div key={cmdIndex} className="bg-muted p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-2">{cmd.label}</p>
                    <div className="flex items-center gap-2">
                      <code className="text-foreground font-mono text-sm flex-1 break-all">{cmd.cmd}</code>
                      <button
                        onClick={() => copyToClipboard(cmd.cmd, cmdIndex)}
                        className="p-2 hover:bg-background rounded transition-colors"
                      >
                        {copiedIndex === cmdIndex ? (
                          <Check className="w-4 h-4 text-green-500" />
                        ) : (
                          <Copy className="w-4 h-4 text-muted-foreground" />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {step.fileContent && (
                <div className="bg-muted p-4 rounded-lg mb-6">
                  <p className="text-sm font-semibold text-foreground mb-2">{step.fileContent.filename}</p>
                  <pre className="text-xs text-muted-foreground overflow-x-auto whitespace-pre-wrap break-words">
                    {step.fileContent.content}
                  </pre>
                </div>
              )}

              {step.note && (
                <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg mb-4">
                  <p className="text-sm text-blue-900">💡 {step.note}</p>
                </div>
              )}

              {step.warning && (
                <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                  <p className="text-sm text-yellow-900">⚠️ {step.warning}</p>
                </div>
              )}
            </Card>
          ))}
        </div>

        <Card className="p-8 border-border mt-12 bg-primary/5">
          <h3 className="text-xl font-bold text-foreground mb-4">演習完了後</h3>
          <p className="text-muted-foreground mb-6">
            この演習を完了すると、以下のスキルが身につきます：
          </p>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground">
            <li>ローカルリポジトリの作成と初期化</li>
            <li>ファイルのステージングとコミット</li>
            <li>リモートリポジトリへのプッシュ</li>
            <li>ファイルの編集と変更の追跡</li>
            <li>バージョン管理とロールバック</li>
            <li>Gitコマンドの基本操作</li>
          </ul>
        </Card>
      </div>

      {/* ナビゲーションボタン */}
      <div className="border-t border-border bg-background py-6 mt-12">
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
            onClick={() => setLocation("/collaborative-work-exercise")}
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
