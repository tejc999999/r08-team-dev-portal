import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Copy, AlertCircle, ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

interface TutorialStep {
  title: string;
  description: string;
  commands?: string[];
  note?: string;
  errorHandling?: {
    title: string;
    description: string;
    solutions: Array<{
      title: string;
      description?: string;
      command: string;
    }>;
  };
  environment?: "windows" | "mac" | "linux" | "all";
}

const steps: TutorialStep[] = [
  {
    title: "Step 1: Gitのインストール",
    description: "公式ウェブサイトからGitをダウンロードしてインストールします。",
    note: "Windows、Mac、Linuxで異なるインストール方法があります。",
    environment: "all"
  },
  {
    title: "Step 2: ユーザー情報の設定",
    description: "Gitに登録するユーザー名とメールアドレスを設定します。",
    commands: [
      "git config --global user.name \"Your Name\"",
      "git config --global user.email \"your.email@example.com\""
    ],
    note: "グローバル設定（--global）を使用すると、すべてのリポジトリで有効になります。",
    environment: "all"
  },
  {
    title: "Step 3: 学内環境でのプロキシ設定",
    description: "学内ネットワークを使用する場合、プロキシサーバーを設定する必要があります。",
    commands: [
      "git config --global http.proxy http://172.17.0.2:80",
      "git config --global https.proxy http://172.17.0.2:80"
    ],
    note: "プロキシサーバー: 172.17.0.2、ポート: 80。学外ではこの設定を削除してください。",
    environment: "all"
  },
  {
    title: "Step 4: 設定の確認",
    description: "設定が正しく反映されたか確認します。",
    commands: [
      "git config --global --list"
    ],
    note: "user.name、user.email、http.proxy、https.proxyが表示されることを確認してください。",
    environment: "all"
  },
  {
    title: "Step 5: リポジトリの初期化",
    description: "新しいGitリポジトリを作成するか、既存のリポジトリをクローンします。",
    commands: [
      "# 新しいリポジトリを作成する場合",
      "mkdir my-project",
      "cd my-project",
      "git init",
      "",
      "# 既存のリポジトリをクローンする場合",
      "git clone https://github.com/username/repository.git"
    ],
    note: "リポジトリは、プロジェクトのバージョン管理を行う場所です。",
    environment: "all"
  },
  {
    title: "Step 6: 最初のコミット",
    description: "ファイルを追加してコミットします。",
    commands: [
      "# ファイルを追加",
      "※フォルダ内が空の場合はメモ帳等で適当なファイルを作成しておく",
      "git add .",
      "",
      "# コミットメッセージを付けてコミット",
      "git commit -m \"Initial commit\""
    ],
    note: "コミットメッセージは、変更内容を簡潔に説明する必要があります。",
    environment: "all"
  },
  {
    title: "Step 6.5: GitHubでのアカウント作成",
    description: "GitHubのアカウントを作成します。まだアカウントを持っていない場合は、以下の手順に従ってください。",
    note: "GitHubは、Gitリポジトリをホストするための無料のプラットフォームです。https://github.com にアクセスして、\"Sign up\"ボタンをクリックしてください。メールアドレス、ユーザー名、パスワードを入力して、アカウントを作成します。",
    environment: "all"
  },
  {
    title: "Step 6.6: GitHubでのパブリックリポジトリ作成",
    description: "GitHubでパブリックリポジトリを作成します。",
    note: "GitHubにログイン後、右上の\"+\"アイコンをクリックして\"New repository\"を選択します。リポジトリ名を入力し、\"Public\"を選択して\"Create repository\"をクリックしてください。",
    environment: "all"
  },
  {
    title: "Step 6.7: Personal Access Token（PAT）の作成",
    description: "GitHubへのプッシュ時に使用するPersonal Access Token（PAT）を作成します。",
    note: "PATはパスワードの代わりに使用される認証トークンです。セキュリティ上、パスワードを直接使用するよりもPATを使用することが推奨されています。",
    environment: "all"
  },
  {
    title: "Step 7: Personal Access Token（PAT）の作成手順",
    description: "GitHubでPATを作成するための詳細な手順です。",
    note: "PATの作成手順：\n1. GitHubにログイン\n2. 右上のプロフィールアイコン → Settings\n3. 左サイドバーの\"Developer settings\"\n4. \"Personal access tokens\" → \"Tokens (classic)\"\n5. \"Generate new token(classic)\"をクリック\n6. トークン名を入力（例：my-git-token）\n7. 有効期限を選択\n8. スコープで\"repo\"にチェック\n9. \"Generate token\"をクリック\n10. トークンをコピーして安全に保管（二度と表示されません）",
    environment: "all"
  },
  {
    title: "Step 8: リモートリポジトリへのプッシュ（トークン認証）",
    description: "Personal Access Tokenを使用してローカルリポジトリをGitHubにプッシュします。",
    commands: [
      "# リモートリポジトリを追加（HTTPS）",
      "git remote add origin https://github.com/your-username/repository.git",
      "",
      "# ローカルの変更をリモートリポジトリにプッシュ",
      "git push -u origin main",
      "",
      "# プッシュ時にユーザー名とトークンを入力",
      "# ユーザー名: your-github-username",
      "# パスワード: your-personal-access-token"
    ],
    note: "プッシュ時に認証情報を求められます。ユーザー名にはGitHubのユーザー名を、パスワード欄にはPersonal Access Tokenを入力してください。トークンは絶対に他人と共有しないでください。",
    errorHandling: {
      title: "push時にエラーが発生してしまう場合",
      description: "GitHubのデフォルトで作成されるブランチ名はmainです。しかしローカルにインストールしたgitなどのツールでは、デフォルトのブランチ名がmasterになっていることがあります。この場合、ローカルのブランチ名masterがGitHub上に存在しないため、pushできない（GitHubに登録できない）ことがあります。以下、回避方法を記します。",
      solutions: [
        {
          title: "（1）ローカルのブランチ名をmaster→mainに変える",
          command: "git branch -m master main"
        },
        {
          title: "（2）ローカルのブランチ名masterのまま新しくGitHub上にもmasterブランチを作る",
          description: "上位（GitHub）を認識することで新規作成を始める（-uがない場合、同名ブランチが存在しないときはエラー）",
          command: "git push -u origin master"
        }
      ]
    },
    environment: "all"
  },
  {
    title: "Step 9: 認証情報の保存（オプション）",
    description: "毎回トークンを入力するのを避けるため、Git認証情報をキャッシュに保存できます。",
    commands: [
      "# 認証情報をメモリに15分間キャッシュ",
      "git config --global credential.helper cache",
      "",
      "# または、認証情報をディスクに永続保存（Windows）",
      "git config --global credential.helper wincred",
      "",
      "# または、認証情報をディスクに永続保存（Mac）",
      "git config --global credential.helper osxkeychain",
      "",
      "# または、認証情報をディスクに永続保存（Linux）",
      "git config --global credential.helper store"
    ],
    note: "credential.helperを使用すると、初回のみトークンを入力すれば、以降は自動的に認証されます。セキュリティを考慮して、個人用PCでのみ使用してください。",
    environment: "all"
  }
];

export default function GitSetupTutorial() {
  const [, setLocation] = useLocation();
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Git セットアップガイド</h1>
          <p className="text-lg text-muted-foreground">
            このチュートリアルでは、Gitを初めて使用する方向けに、基本的なセットアップ手順をステップバイステップで説明します。
          </p>
        </div>

        <div className="space-y-6">
          {steps.map((step, index) => (
            <Card key={index} className="p-8 border-border">
              <div className="mb-6">
                <div className="flex items-start justify-between mb-3">
                  <h2 className="text-2xl font-bold text-foreground">{step.title}</h2>
                  <div className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                    ステップ {index + 1}
                  </div>
                </div>
                <p className="text-lg text-muted-foreground">{step.description}</p>
              </div>

              {step.commands && (
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-foreground mb-3">コマンド例：</h3>
                  <div className="space-y-2">
                    {step.commands.map((command, cmdIndex) => (
                      <div key={cmdIndex}>
                        {command === "" ? (
                          <div className="h-2" />
                        ) : (
                          <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border group hover:bg-muted/50 transition-colors">
                            <code className="text-sm font-mono text-foreground break-all">
                              {command}
                            </code>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => copyToClipboard(command, cmdIndex)}
                              className="opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              {copiedIndex === cmdIndex ? (
                                <Check className="w-4 h-4 text-green-600" />
                              ) : (
                                <Copy className="w-4 h-4" />
                              )}
                            </Button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {step.note && (
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex gap-3">
                  <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-yellow-800 whitespace-pre-wrap">{step.note}</p>
                </div>
              )}

              {step.errorHandling && (
                <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <h3 className="text-lg font-semibold text-red-900 mb-3">{step.errorHandling.title}</h3>
                  <p className="text-sm text-red-800 mb-4">{step.errorHandling.description}</p>
                  <div className="space-y-3">
                    {step.errorHandling.solutions.map((solution, solIndex) => (
                      <div key={solIndex} className="bg-white p-3 rounded border border-red-200">
                        <p className="text-sm font-semibold text-red-900 mb-2">{solution.title}</p>
                        {solution.description && (
                          <p className="text-xs text-red-800 mb-2">{solution.description}</p>
                        )}
                        <div className="flex items-center justify-between">
                          <code className="text-xs font-mono text-gray-700 break-all">{solution.command}</code>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => copyToClipboard(solution.command, 1000 + solIndex)}
                            className="ml-2"
                          >
                            {copiedIndex === 1000 + solIndex ? (
                              <Check className="w-4 h-4 text-green-600" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>

        <Card className="p-8 border-border mt-12 bg-primary/5">
          <h2 className="text-2xl font-bold text-foreground mb-4">学内環境でのプロキシ設定について</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              学内ネットワークを使用する場合、インターネットアクセスにプロキシサーバーを経由する必要があります。
            </p>
            <div className="p-4 bg-background border border-border rounded-lg">
              <p className="font-semibold text-foreground mb-2">プロキシ設定情報：</p>
              <ul className="space-y-2 text-sm">
                <li><strong>プロキシサーバー：</strong> 172.17.0.2</li>
                <li><strong>ポート：</strong> 80</li>
                <li><strong>プロトコル：</strong> HTTP/HTTPS</li>
              </ul>
            </div>
            <p>
              上記の設定は、Step 3 で実施しています。学外でネットワークを使用する場合は、以下のコマンドでプロキシ設定を削除してください：
            </p>
            <div className="flex items-center justify-between p-4 bg-background border border-border rounded-lg group hover:bg-muted/30 transition-colors">
              <code className="text-sm font-mono text-foreground">
                git config --global --unset http.proxy
              </code>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => copyToClipboard("git config --global --unset http.proxy", 999)}
              >
                <Copy className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>

        <Card className="p-8 border-border mt-12 bg-blue-50">
          <h2 className="text-2xl font-bold text-blue-900 mb-4">Personal Access Token（PAT）について</h2>
          <div className="space-y-4 text-blue-800">
            <p>
              Personal Access Tokenは、GitHubへのアクセスを認証するための安全な方法です。パスワードの代わりにトークンを使用することで、セキュリティが向上します。
            </p>
            <div className="p-4 bg-white border border-blue-200 rounded-lg">
              <p className="font-semibold text-blue-900 mb-2">トークンの特徴：</p>
              <ul className="space-y-2 text-sm list-disc list-inside">
                <li>パスワードより安全（スコープを制限できる）</li>
                <li>有効期限を設定できる</li>
                <li>必要に応じて無効化できる</li>
                <li>複数のトークンを作成できる</li>
              </ul>
            </div>
            <p>
              <strong>重要：</strong> トークンは一度だけ表示されます。安全な場所に保管してください。紛失した場合は、新しいトークンを作成する必要があります。
            </p>
          </div>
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
            onClick={() => setLocation("/first-repository-exercise")}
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
