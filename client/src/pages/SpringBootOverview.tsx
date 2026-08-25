import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, ChevronDown, ChevronUp } from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";

export default function SpringBootOverview() {
  const [, setLocation] = useLocation();
  const [expandedSections, setExpandedSections] = useState<{
    [key: string]: boolean;
  }>({
    framework: true,
    evolution: true,
    components: true,
  });

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* ヘッダー */}
        <div className="mb-8">
          <Button
            variant="outline"
            onClick={() => setLocation("/learning/2")}
            className="mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            学習ページに戻る
          </Button>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            SpringBoot概要
          </h1>
          <p className="text-lg text-gray-600">
            モダンなJavaフレームワークの基礎を学ぶ
          </p>
        </div>

        {/* 内容1: フレームワークとは */}
        <Card className="mb-6 border-l-4 border-l-blue-500 shadow-lg">
          <div className="p-6">
            <button
              onClick={() => toggleSection("framework")}
              className="w-full flex items-center justify-between hover:bg-gray-50 p-2 rounded transition"
            >
              <h2 className="text-2xl font-bold text-gray-900">
                【内容1】フレームワークとは
              </h2>
              {expandedSections.framework ? (
                <ChevronUp className="w-6 h-6" />
              ) : (
                <ChevronDown className="w-6 h-6" />
              )}
            </button>

            {expandedSections.framework && (
              <div className="mt-6 space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-blue-700 mb-3">
                    フレームワークの定義
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    フレームワークは、アプリケーション開発の基盤となる再利用可能なコンポーネントやライブラリの集合です。開発者が一から全てを構築する必要がなく、フレームワークが提供する機能を活用することで、開発時間を短縮し、品質を向上させることができます。
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-blue-700 mb-3">
                    MVCアーキテクチャ
                  </h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    SpringBootは、MVCアーキテクチャに基づいて設計されています。MVCとは、Model-View-Controllerの3つの層に責任を分離する設計パターンです。
                  </p>

                  <div className="space-y-3 bg-blue-50 p-4 rounded-lg">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">
                        Model（モデル）
                      </h4>
                      <p className="text-gray-700">
                        データと業務ロジックを担当します。データベースとの連携、計算処理、バリデーションなどを行います。
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">
                        View（ビュー）
                      </h4>
                      <p className="text-gray-700">
                        ユーザーに表示される画面を担当します。HTMLテンプレートエンジン（Thymeleaf、JSP等）を使用して、動的にHTMLを生成します。
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">
                        Controller（コントローラー）
                      </h4>
                      <p className="text-gray-700">
                        ユーザーのリクエストを受け取り、Modelに処理を指示し、その結果をViewに渡します。リクエストの処理フロー全体を制御します。
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-blue-700 mb-3">
                    MVCの流れ
                  </h3>
                  <div className="bg-gray-100 p-4 rounded-lg font-mono text-sm">
                    <div className="text-gray-700">
                      1. ユーザーがブラウザでリクエストを送信
                    </div>
                    <div className="text-gray-700">↓</div>
                    <div className="text-gray-700">
                      2. Controller がリクエストを受け取る
                    </div>
                    <div className="text-gray-700">↓</div>
                    <div className="text-gray-700">
                      3. Controller が Model に処理を指示
                    </div>
                    <div className="text-gray-700">↓</div>
                    <div className="text-gray-700">
                      4. Model がデータベースから情報を取得・処理
                    </div>
                    <div className="text-gray-700">↓</div>
                    <div className="text-gray-700">
                      5. Controller が結果を View に渡す
                    </div>
                    <div className="text-gray-700">↓</div>
                    <div className="text-gray-700">
                      6. View がHTMLを生成してユーザーに表示
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* 内容2: JavaEE→Spring→SpringBootへの変遷 */}
        <Card className="mb-6 border-l-4 border-l-purple-500 shadow-lg">
          <div className="p-6">
            <button
              onClick={() => toggleSection("evolution")}
              className="w-full flex items-center justify-between hover:bg-gray-50 p-2 rounded transition"
            >
              <h2 className="text-2xl font-bold text-gray-900">
                【内容2】JavaEE→Spring→SpringBootへの変遷
              </h2>
              {expandedSections.evolution ? (
                <ChevronUp className="w-6 h-6" />
              ) : (
                <ChevronDown className="w-6 h-6" />
              )}
            </button>

            {expandedSections.evolution && (
              <div className="mt-6 space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-purple-700 mb-3">
                    JavaEE時代（2000年代初期）
                  </h3>
                  <div className="bg-purple-50 p-4 rounded-lg space-y-2">
                    <p className="text-gray-700">
                      <strong>特徴：</strong> Java Enterprise Edition
                      の時代。複雑な設定ファイルが必要で、開発が煩雑でした。
                    </p>
                    <p className="text-gray-700">
                      <strong>課題：</strong> XML設定が複雑、セットアップが難しい、学習曲線が急
                    </p>
                    <p className="text-gray-700">
                      <strong>使用技術：</strong> EJB、JSP、Servlet、JDBC
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-purple-700 mb-3">
                    Spring時代（2000年代中期～）
                  </h3>
                  <div className="bg-purple-50 p-4 rounded-lg space-y-2">
                    <p className="text-gray-700">
                      <strong>特徴：</strong>
                      Springフレームワークが登場。JavaEEの複雑さを軽減し、より簡潔なコード記述が可能に。
                    </p>
                    <p className="text-gray-700">
                      <strong>革新点：</strong> DI（依存性注入）、AOP（アスペクト指向プログラミング）の導入
                    </p>
                    <p className="text-gray-700">
                      <strong>改善：</strong> XML設定は依然必要だが、JavaEEより簡潔
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-purple-700 mb-3">
                    SpringBoot時代（2014年～現在）
                  </h3>
                  <div className="bg-purple-50 p-4 rounded-lg space-y-2">
                    <p className="text-gray-700">
                      <strong>特徴：</strong>
                      SpringBootは、Springをさらに簡潔にしたもの。設定より規約（Convention over Configuration）を重視。
                    </p>
                    <p className="text-gray-700">
                      <strong>革新点：</strong> 自動設定、組み込みサーバー、スターター依存関係
                    </p>
                    <p className="text-gray-700">
                      <strong>利点：</strong>
                      ほぼ設定不要で開発開始可能、開発効率が大幅に向上
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="text-xl font-semibold text-purple-700 mb-3">
                    進化の比較表
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-sm">
                      <thead>
                        <tr className="bg-purple-200">
                          <th className="border border-purple-300 p-2 text-left">
                            項目
                          </th>
                          <th className="border border-purple-300 p-2 text-left">
                            JavaEE
                          </th>
                          <th className="border border-purple-300 p-2 text-left">
                            Spring
                          </th>
                          <th className="border border-purple-300 p-2 text-left">
                            SpringBoot
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-purple-300 p-2">
                            設定の複雑さ
                          </td>
                          <td className="border border-purple-300 p-2">
                            非常に複雑
                          </td>
                          <td className="border border-purple-300 p-2">
                            中程度
                          </td>
                          <td className="border border-purple-300 p-2">
                            最小限
                          </td>
                        </tr>
                        <tr className="bg-gray-50">
                          <td className="border border-purple-300 p-2">
                            学習難易度
                          </td>
                          <td className="border border-purple-300 p-2">高い</td>
                          <td className="border border-purple-300 p-2">中程度</td>
                          <td className="border border-purple-300 p-2">低い</td>
                        </tr>
                        <tr>
                          <td className="border border-purple-300 p-2">
                            開発速度
                          </td>
                          <td className="border border-purple-300 p-2">遅い</td>
                          <td className="border border-purple-300 p-2">中程度</td>
                          <td className="border border-purple-300 p-2">高速</td>
                        </tr>
                        <tr className="bg-gray-50">
                          <td className="border border-purple-300 p-2">
                            自動設定
                          </td>
                          <td className="border border-purple-300 p-2">なし</td>
                          <td className="border border-purple-300 p-2">なし</td>
                          <td className="border border-purple-300 p-2">あり</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* 内容3: 主要なSpringコンポーネント */}
        <Card className="mb-6 border-l-4 border-l-green-500 shadow-lg">
          <div className="p-6">
            <button
              onClick={() => toggleSection("components")}
              className="w-full flex items-center justify-between hover:bg-gray-50 p-2 rounded transition"
            >
              <h2 className="text-2xl font-bold text-gray-900">
                【内容3】主要なSpringコンポーネント
              </h2>
              {expandedSections.components ? (
                <ChevronUp className="w-6 h-6" />
              ) : (
                <ChevronDown className="w-6 h-6" />
              )}
            </button>

            {expandedSections.components && (
              <div className="mt-6 space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    Spring MVC
                  </h3>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <p className="text-gray-700 mb-2">
                      <strong>目的：</strong> Webアプリケーション開発
                    </p>
                    <p className="text-gray-700 mb-2">
                      <strong>説明：</strong>
                      MVCアーキテクチャに基づいたWebフレームワーク。HTTPリクエストを処理し、HTMLレスポンスを返します。
                    </p>
                    <p className="text-gray-700">
                      <strong>例：</strong> ユーザーがブラウザでURLにアクセス
                      → ControllerがリクエストをハンドルしてViewを返す
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    Spring DI（依存性注入）
                  </h3>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <p className="text-gray-700 mb-2">
                      <strong>目的：</strong> オブジェクト間の依存関係を管理
                    </p>
                    <p className="text-gray-700 mb-2">
                      <strong>説明：</strong>
                      オブジェクトが必要とする依存関係を、外部から注入する仕組み。コードの結合度を低下させ、テストしやすくします。
                    </p>
                    <p className="text-gray-700">
                      <strong>例：</strong> @Autowired
                      アノテーションで自動的にBeanを注入
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    Spring Security
                  </h3>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <p className="text-gray-700 mb-2">
                      <strong>目的：</strong> セキュリティ管理
                    </p>
                    <p className="text-gray-700 mb-2">
                      <strong>説明：</strong>
                      ユーザー認証（ログイン）、認可（権限管理）、CSRF対策などのセキュリティ機能を提供します。
                    </p>
                    <p className="text-gray-700">
                      <strong>例：</strong>
                      ユーザー認証、ロールベースのアクセス制御
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    Spring Data
                  </h3>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <p className="text-gray-700 mb-2">
                      <strong>目的：</strong> データベースアクセス
                    </p>
                    <p className="text-gray-700 mb-2">
                      <strong>説明：</strong>
                      ORM（Object-Relational Mapping）を使用してデータベースと連携。SQLを直接書かずにJavaオブジェクトでデータベース操作ができます。
                    </p>
                    <p className="text-gray-700">
                      <strong>例：</strong> JPA、Hibernateを使用したデータ永続化
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-green-700 mb-3">
                    Spring Validation
                  </h3>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <p className="text-gray-700 mb-2">
                      <strong>目的：</strong> データ検証
                    </p>
                    <p className="text-gray-700 mb-2">
                      <strong>説明：</strong>
                      ユーザー入力データの妥当性を検証。アノテーションを使用して簡潔に検証ルールを定義できます。
                    </p>
                    <p className="text-gray-700">
                      <strong>例：</strong> @NotNull、@Email、@Size
                      などのアノテーション
                    </p>
                  </div>
                </div>

                <div className="mt-6 bg-blue-100 border-l-4 border-l-blue-500 p-4 rounded">
                  <p className="text-gray-800 font-semibold mb-2">
                    💡 ポイント
                  </p>
                  <p className="text-gray-700">
                    これらのコンポーネントは独立して使用することもできますが、SpringBootではこれらが統合され、最小限の設定で全ての機能を活用できます。
                  </p>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* まとめ */}
        <Card className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg">
          <div className="p-6">
            <h3 className="text-2xl font-bold mb-4">まとめ</h3>
            <ul className="space-y-2">
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  SpringBootはJavaEEとSpringの進化形で、最小限の設定で高速開発が可能
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  MVCアーキテクチャにより、責任を明確に分離して開発できる
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  Spring MVC、DI、Security、Data、Validationなど、豊富なコンポーネントを活用できる
                </span>
              </li>
              <li className="flex items-start">
                <span className="mr-3">✓</span>
                <span>
                  自動設定により、開発者は業務ロジックに集中できる
                </span>
              </li>
            </ul>
          </div>
        </Card>

        {/* 戻るボタン */}
        <div className="mt-8">
          <Button
            onClick={() => setLocation("/learning/2")}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            学習ページに戻る
          </Button>
        </div>
      </div>
    </div>
  );
}
