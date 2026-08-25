import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Copy, Check, ArrowRight } from "lucide-react";
import { useLocation, Link } from "wouter";
import { useState } from "react";

export default function CollaborativeWorkExercise() {
  const [, setLocation] = useLocation();
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);

  const copyToClipboard = (text: string, index: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const sections = [
    {
      title: "セクション1：リポジトリ所有者の準備",
      steps: [
        {
          title: "ステップ1：GitHubでパブリックリポジトリを作成",
          description: "チーム開発用のパブリックリポジトリを作成します。",
          commands: [
            { label: "GitHubにアクセス", cmd: "https://github.com/new" },
          ],
          note: "Repository nameを「team-project」とし、「Public」を選択してリポジトリを作成してください。",
        },
        {
          title: "ステップ2：初期ファイルをプッシュ",
          description: "リポジトリに初期ファイルをプッシュします。",
          commands: [
            { label: "ローカルリポジトリを作成", cmd: "mkdir team-project && cd team-project" },
            { label: "Gitを初期化", cmd: "git init" },
            { label: "初期ファイルを作成", cmd: "echo '# Team Project' > README.md" },
            { label: "ファイルをステージング", cmd: "git add ." },
            { label: "コミット", cmd: 'git commit -m "Initial commit"' },
            { label: "リモートを追加", cmd: "git remote add origin https://github.com/your-username/team-project.git" },
            { label: "プッシュ", cmd: "git push -u origin main" },
          ],
        },
        {
          title: "ステップ3：コラボレータを登録",
          description: "クラスメイトをコラボレータとして登録します。",
          commands: [
            { label: "GitHubのリポジトリページにアクセス", cmd: "https://github.com/your-username/team-project" },
            { label: "Settings → Collaborators → Add people", cmd: "クラスメイトのGitHubユーザー名を入力して招待" },
          ],
          note: "コラボレータが招待を受け入れると、リポジトリへのアクセス権が付与されます。",
        },
      ],
    },
    {
      title: "セクション2：コラボレータの作業",
      steps: [
        {
          title: "ステップ4：コラボレータが招待を受け入れ",
          description: "リポジトリ所有者からの招待を受け入れます。",
          commands: [
            { label: "GitHubの通知を確認", cmd: "https://github.com/notifications" },
          ],
          note: "招待メールまたはGitHubの通知から「Accept invitation」をクリックしてください。",
        },
        {
          title: "ステップ5：コラボレータがリポジトリをクローン",
          description: "所有者のリポジトリをローカルにクローンします。",
          commands: [
            { label: "リポジトリをクローン", cmd: "git clone https://github.com/owner-username/team-project.git" },
            { label: "クローンしたフォルダに移動", cmd: "cd team-project" },
          ],
          note: "owner-usernameはリポジトリ所有者のGitHubユーザー名に置き換えてください。",
        },
        {
          title: "ステップ6：コラボレータがファイルを編集",
          description: "クローンしたリポジトリのファイルを編集します。",
          commands: [
            { label: "ファイルを編集（テキストエディタで開く）", cmd: "code README.md" },
          ],
          fileContent: {
            filename: "README.md（コラボレータが編集）",
            content: `# Team Project

## チームメンバー
- リポジトリ所有者
- コラボレータ

## プロジェクト概要
このプロジェクトはGitを使用したチーム開発を学ぶためのプロジェクトです。

## 機能
- ユーザー管理
- ファイル管理
- バージョン管理`,
          },
        },
        {
          title: "ステップ7：コラボレータが変更をコミットしてプッシュ",
          description: "編集内容をコミットしてリモートリポジトリにプッシュします。",
          commands: [
            { label: "変更を確認", cmd: "git status" },
            { label: "ファイルをステージング", cmd: "git add README.md" },
            { label: "コミット", cmd: 'git commit -m "Add team members and project overview"' },
            { label: "プッシュ", cmd: "git push origin main" },
          ],
        },
      ],
    },
    {
      title: "セクション3：所有者がリモートの変更を確認",
      steps: [
        {
          title: "ステップ8：所有者がリモートの変更を確認",
          description: "GitHubのウェブサイトで、コラボレータの変更を確認します。",
          commands: [
            { label: "GitHubのリポジトリページにアクセス", cmd: "https://github.com/your-username/team-project" },
          ],
          note: "README.mdがコラボレータによって更新されていることを確認してください。",
        },
        {
          title: "ステップ9：所有者がローカルに変更を取得",
          description: "リモートリポジトリの変更をローカルに取得します。",
          commands: [
            { label: "リモートの変更を確認", cmd: "git fetch origin" },
            { label: "ローカルにマージ", cmd: "git pull origin main" },
            { label: "ファイルの内容を確認", cmd: "cat README.md" },
          ],
          note: "git pull は git fetch と git merge を組み合わせたコマンドです。",
        },
      ],
    },
    {
      title: "セクション4：コンフリクトの発生と解消",
      steps: [
        {
          title: "ステップ10：所有者がファイルを編集",
          description: "所有者がREADME.mdの同じ部分を編集します。",
          commands: [
            { label: "ファイルを編集", cmd: "code README.md" },
          ],
          fileContent: {
            filename: "README.md（所有者が編集）",
            content: `# Team Project

## チームメンバー
- リポジトリ所有者（プロジェクトリード）
- コラボレータ（開発者）

## プロジェクト概要
このプロジェクトはGitを使用したチーム開発を学ぶためのプロジェクトです。

## 機能
- ユーザー管理
- ファイル管理
- バージョン管理

## 開発環境
- Git
- GitHub
- Visual Studio Code`,
          },
        },
        {
          title: "ステップ11：所有者がコミットしてプッシュ",
          description: "編集内容をコミットしてプッシュします。",
          commands: [
            { label: "ファイルをステージング", cmd: "git add README.md" },
            { label: "コミット", cmd: 'git commit -m "Add development environment section"' },
            { label: "プッシュ", cmd: "git push origin main" },
          ],
        },
        {
          title: "ステップ12：コラボレータも同じ部分を編集",
          description: "コラボレータが同じ部分を異なる内容で編集します。",
          commands: [
            { label: "ファイルを編集", cmd: "code README.md" },
          ],
          fileContent: {
            filename: "README.md（コラボレータが別の編集）",
            content: `# Team Project

## チームメンバー
- リポジトリ所有者
- コラボレータ（テスター）

## プロジェクト概要
このプロジェクトはGitを使用したチーム開発を学ぶためのプロジェクトです。

## 機能
- ユーザー管理
- ファイル管理
- バージョン管理

## テスト環境
- JUnit
- Mockito
- GitHub Actions`,
          },
        },
        {
          title: "ステップ13：コラボレータがプッシュしようとする",
          description: "コラボレータが編集内容をプッシュしようとします。",
          commands: [
            { label: "ファイルをステージング", cmd: "git add README.md" },
            { label: "コミット", cmd: 'git commit -m "Add testing environment section"' },
            { label: "プッシュを試みる", cmd: "git push origin main" },
          ],
          warning: "このステップでプッシュが失敗します。これはコンフリクトが発生しているためです。",
        },
        {
          title: "ステップ14：コンフリクトを解決",
          description: "発生したコンフリクトを手動で解決します。",
          commands: [
            { label: "リモートの最新を取得", cmd: "git fetch origin" },
            { label: "マージを試みる", cmd: "git merge origin/main" },
            { label: "コンフリクト箇所を確認", cmd: "git status" },
            { label: "ファイルを編集してコンフリクトを解決", cmd: "code README.md" },
          ],
          fileContent: {
            filename: "README.md（コンフリクト解決後）",
            content: `# Team Project

## チームメンバー
- リポジトリ所有者（プロジェクトリード）
- コラボレータ（開発者・テスター）

## プロジェクト概要
このプロジェクトはGitを使用したチーム開発を学ぶためのプロジェクトです。

## 機能
- ユーザー管理
- ファイル管理
- バージョン管理

## 開発環境
- Git
- GitHub
- Visual Studio Code

## テスト環境
- JUnit
- Mockito
- GitHub Actions`,
          },
          note: "コンフリクト箇所は <<<<<<< HEAD から ======= までが現在のブランチ、======= から >>>>>>> までがマージするブランチの内容です。両方を統合して保存してください。",
        },
        {
          title: "ステップ15：コンフリクト解決後にコミット",
          description: "コンフリクトを解決した内容をコミットします。",
          commands: [
            { label: "ファイルをステージング", cmd: "git add README.md" },
            { label: "マージコミットを作成", cmd: 'git commit -m "Merge branch and resolve conflict"' },
          ],
          note: "マージコミットは自動的に作成されます。メッセージはデフォルトのままでも構いません。",
        },
        {
          title: "ステップ16：コンフリクト解決後にプッシュ",
          description: "コンフリクトを解決した内容をプッシュします。",
          commands: [
            { label: "プッシュ", cmd: "git push origin main" },
          ],
          note: "これで所有者とコラボレータの両方の変更が統合されました。",
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border bg-gradient-to-br from-primary/5 to-transparent py-12">
        <div className="container">
          <Link href="/learning/1" className="text-sm text-primary hover:underline mb-4 inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> モジュールに戻る
          </Link>
          <h1 className="text-4xl font-bold text-foreground mb-4">複数人で作業する</h1>
          <p className="text-lg text-muted-foreground">コラボレータ登録、クローン、編集、コンフリクト解消を学ぶ演習</p>
        </div>
      </div>

      <div className="container py-12">
        <div className="space-y-12">
          {sections.map((section, sectionIndex) => (
            <div key={sectionIndex}>
              <h2 className="text-3xl font-bold text-foreground mb-8 pb-4 border-b border-border">{section.title}</h2>
              <div className="space-y-8">
                {section.steps.map((step, stepIndex) => (
                  <Card key={stepIndex} className="p-8 border-border">
                    <h3 className="text-2xl font-bold text-foreground mb-4">{step.title}</h3>
                    <p className="text-muted-foreground mb-6">{step.description}</p>

                    <div className="space-y-4 mb-6">
                      {step.commands.map((cmd, cmdIndex) => (
                        <div key={cmdIndex} className="bg-muted p-4 rounded-lg">
                          <p className="text-sm text-muted-foreground mb-2">{cmd.label}</p>
                          <div className="flex items-center gap-2">
                            <code className="text-foreground font-mono text-sm flex-1 break-all">{cmd.cmd}</code>
                            <button
                              onClick={() => copyToClipboard(cmd.cmd, `${sectionIndex}-${stepIndex}-${cmdIndex}`)}
                              className="p-2 hover:bg-background rounded transition-colors"
                            >
                              {copiedIndex === `${sectionIndex}-${stepIndex}-${cmdIndex}` ? (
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
            </div>
          ))}
        </div>

        <Card className="p-8 border-border mt-12 bg-primary/5">
          <h3 className="text-xl font-bold text-foreground mb-4">演習完了後</h3>
          <p className="text-muted-foreground mb-6">
            この演習を完了すると、以下のスキルが身につきます：
          </p>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground">
            <li>コラボレータの登録と管理</li>
            <li>リポジトリのクローン</li>
            <li>複数人での同時編集</li>
            <li>プッシュとプル</li>
            <li>コンフリクトの検出と解決</li>
            <li>マージコミット</li>
            <li>チーム開発の基本的なワークフロー</li>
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
            onClick={() => setLocation("/learning/2")}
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
