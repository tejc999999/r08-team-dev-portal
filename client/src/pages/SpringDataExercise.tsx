import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Copy, Check, AlertCircle } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useState } from "react";

const CodeBlock = ({ code, language = "bash" }: { code: string; language?: string }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative bg-slate-900 rounded-lg overflow-hidden my-4">
      <div className="flex justify-between items-center px-4 py-2 bg-slate-800">
        <span className="text-xs text-slate-400">{language}</span>
        <button
          onClick={handleCopy}
          className="text-slate-400 hover:text-slate-200 transition-colors"
        >
          {copied ? (
            <Check className="w-4 h-4" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </button>
      </div>
      <pre className="p-4 text-sm text-slate-100 overflow-x-auto">
        <code>{code}</code>
      </pre>
    </div>
  );
};

export default function SpringDataExercise() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border bg-gradient-to-br from-primary/5 to-transparent py-12">
        <div className="container">
          <Link href="/learning/2" className="text-sm text-primary hover:underline mb-4 inline-block">
            ← 学習ページに戻る
          </Link>
          <h1 className="text-4xl font-bold text-foreground mb-4">Spring Data演習</h1>
          <p className="text-lg text-muted-foreground">
            JPAとH2データベースを使用したデータ永続化
          </p>
        </div>
      </div>

      <div className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {/* 内容1: ORマッパーの説明 */}
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">内容1: ORマッパーとは</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ORマッパーの概要</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    ORマッパー（Object-Relational Mapper）は、オブジェクト指向プログラミング言語とリレーショナルデータベース間のデータマッピングを自動化するツールです。
                  </p>
                  <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800">
                    <p className="text-sm text-foreground font-semibold mb-2">主な役割：</p>
                    <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                      <li>JavaクラスとDBテーブルの対応付け</li>
                      <li>オブジェクトのプロパティとカラムのマッピング</li>
                      <li>SQLの自動生成と実行</li>
                      <li>トランザクション管理</li>
                      <li>キャッシング機能</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ORマッパーのメリット</h3>
                  <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                    <li><strong>開発効率向上</strong>：SQLを直接書く必要が減り、開発時間が短縮される</li>
                    <li><strong>保守性向上</strong>：データベーススキーマ変更時の影響が最小限</li>
                    <li><strong>データベース独立性</strong>：データベースの種類を変更しやすい</li>
                    <li><strong>オブジェクト指向開発</strong>：Javaのオブジェクト指向の恩恵を受けられる</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">JavaのORマッパー</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Javaで有名なORマッパーは以下の通りです。
                  </p>
                  <div className="space-y-3">
                    <div className="border-l-4 border-primary pl-4">
                      <p className="font-semibold text-sm text-foreground">Hibernate</p>
                      <p className="text-xs text-muted-foreground">最も有名なORマッパー。JPA（Java Persistence API）の実装</p>
                    </div>
                    <div className="border-l-4 border-primary pl-4">
                      <p className="font-semibold text-sm text-foreground">JPA（Java Persistence API）</p>
                      <p className="text-xs text-muted-foreground">Javaの標準仕様。Hibernateなどの実装がある</p>
                    </div>
                    <div className="border-l-4 border-primary pl-4">
                      <p className="font-semibold text-sm text-foreground">Spring Data JPA</p>
                      <p className="text-xs text-muted-foreground">JPAをSpringで簡単に使用できるようにしたもの</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* 内容2: H2データベースの説明 */}
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">内容2: H2データベース</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">H2の特徴</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    H2は、Javaで書かれた軽量で高速なリレーショナルデータベースです。
                  </p>
                  <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800">
                    <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                      <li><strong>軽量</strong>：ファイルサイズが小さく、メモリ使用量が少ない</li>
                      <li><strong>高速</strong>：インメモリデータベースとして動作可能</li>
                      <li><strong>開発向け</strong>：開発・テスト環境に最適</li>
                      <li><strong>埋め込み型</strong>：アプリケーションに組み込んで使用可能</li>
                      <li><strong>SQL対応</strong>：標準的なSQLをサポート</li>
                      <li><strong>Web Console</strong>：ブラウザでデータベースを操作可能</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">H2の用途</h3>
                  <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                    <li>開発環境でのテスト用データベース</li>
                    <li>ユニットテスト時のテストデータベース</li>
                    <li>プロトタイピング</li>
                    <li>デモアプリケーション</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">H2 Web Console</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    H2はブラウザからデータベースを操作できるWeb Consoleを提供しています。
                  </p>
                  <CodeBlock code={`# H2 Web Consoleへのアクセス
http://localhost:8080/h2-console

# 接続情報
JDBC URL: jdbc:h2:mem:testdb
ユーザー名: sa
パスワード: （空白）`} language="text" />
                </div>
              </div>
            </Card>

            {/* 内容3: 注意書き */}
            <Card className="p-8 mb-8 border-orange-200 bg-orange-50 dark:bg-orange-950 dark:border-orange-800">
              <div className="flex gap-4">
                <AlertCircle className="w-6 h-6 text-orange-600 dark:text-orange-400 flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-2xl font-bold text-orange-900 dark:text-orange-100 mb-4">内容3: 重要な注意書き</h2>
                  <p className="text-sm text-orange-800 dark:text-orange-200 mb-4">
                    このコンテンツは、<strong>「REST API演習2」（/rest-api-2-exercise）の内容でプロジェクトが作成されている前提</strong>です。
                  </p>
                  <p className="text-sm text-orange-800 dark:text-orange-200">
                    REST API演習2で作成したプロジェクトに対して、H2データベースとSpring Data JPAを統合します。既存のコレクションベースのリポジトリをデータベースベースに置き換えます。
                  </p>
                </div>
              </div>
            </Card>

            {/* 内容4: データベース統合手順 */}
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">内容4: H2データベース統合手順</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ1: 依存関係の追加</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    pom.xmlにSpring Data JPAとH2の依存関係を追加します。
                  </p>
                  <CodeBlock code={`<dependencies>
    <!-- 既存の依存関係 -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
    
    <!-- Spring Data JPA -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-data-jpa</artifactId>
    </dependency>
    
    <!-- H2 Database -->
    <dependency>
        <groupId>com.h2database</groupId>
        <artifactId>h2</artifactId>
        <scope>runtime</scope>
    </dependency>
    
    <!-- H2 Web Console -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-devtools</artifactId>
        <scope>runtime</scope>
    </dependency>
    
    <!-- H2 Console -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-h2console</artifactId>
    </dependency>
</dependencies>`} language="xml" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ2: application.propertiesの設定</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    H2データベースとJPAの設定を追加します。
                  </p>
                  <CodeBlock code={`# H2 Database Configuration
spring.datasource.url=jdbc:h2:mem:testdb
spring.datasource.driverClassName=org.h2.Driver
spring.datasource.username=sa
spring.datasource.password=

# H2 Web Console
spring.h2.console.enabled=true
spring.h2.console.path=/h2-console

# JPA Configuration
spring.jpa.database-platform=org.hibernate.dialect.H2Dialect
spring.jpa.hibernate.ddl-auto=create-drop
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true`} language="properties" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ3: Book.java（Beanクラス）の定義</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    JPAアノテーションを使用してBeanクラスを定義します。
                  </p>
                  <CodeBlock code={`package com.example.model;

import jakarta.persistence.*;

@Entity
@Table(name = "books")
public class Book {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "title", nullable = false)
    private String title;
    
    @Column(name = "author", nullable = false)
    private String author;
    
    @Column(name = "isbn", nullable = false, unique = true)
    private String isbn;
    
    @Column(name = "price")
    private Double price;

    // コンストラクタ
    public Book() {}

    public Book(String title, String author, String isbn, Double price) {
        this.title = title;
        this.author = author;
        this.isbn = isbn;
        this.price = price;
    }

    // ゲッター・セッター
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getAuthor() { return author; }
    public void setAuthor(String author) { this.author = author; }

    public String getIsbn() { return isbn; }
    public void setIsbn(String isbn) { this.isbn = isbn; }

    public Double getPrice() { return price; }
    public void setPrice(Double price) { this.price = price; }

    @Override
    public String toString() {
        return "Book{" +
                "id=" + id +
                ", title='" + title + '\\'' +
                ", author='" + author + '\\'' +
                ", isbn='" + isbn + '\\'' +
                ", price=" + price +
                '}';
    }
}`} language="java" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ4: BookRepository.java（JpaRepository）</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    JpaRepositoryを継承してリポジトリを定義します。
                  </p>
                  <CodeBlock code={`package com.example.repository;

import com.example.model.Book;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface BookRepository extends JpaRepository<Book, Long> {
    // 標準メソッドはJpaRepositoryから自動的に提供される
    // findAll(), findById(), save(), delete(), deleteById() など
    
    // カスタムメソッド
    Optional<Book> findByIsbn(String isbn);
    
    List<Book> findByAuthor(String author);
    
    List<Book> findByTitleContaining(String title);
    
    // JPQL例
    @Query("SELECT b FROM Book b WHERE b.author = :author ORDER BY b.title")
    List<Book> findBooksByAuthorOrdered(@Param("author") String author);
}`} language="java" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ5: BookService.java（修正版）</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    JpaRepositoryに対応するようにサービス層を修正します。
                  </p>
                  <CodeBlock code={`package com.example.service;

import com.example.model.Book;
import com.example.repository.BookRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class BookService {
    @Autowired
    private BookRepository bookRepository;

    public List<Book> getAllBooks() {
        return bookRepository.findAll();
    }

    public Optional<Book> getBookById(Long id) {
        return bookRepository.findById(id);
    }

    public Book createBook(Book book) {
        return bookRepository.save(book);
    }

    public Book updateBook(Long id, Book bookDetails) {
        Optional<Book> existingBook = bookRepository.findById(id);
        if (existingBook.isPresent()) {
            Book book = existingBook.get();
            book.setTitle(bookDetails.getTitle());
            book.setAuthor(bookDetails.getAuthor());
            book.setIsbn(bookDetails.getIsbn());
            book.setPrice(bookDetails.getPrice());
            return bookRepository.save(book);
        }
        return null;
    }

    public void deleteBook(Long id) {
        bookRepository.deleteById(id);
    }

    public Optional<Book> getBookByIsbn(String isbn) {
        return bookRepository.findByIsbn(isbn);
    }

    public List<Book> getBooksByAuthor(String author) {
        return bookRepository.findByAuthor(author);
    }
}`} language="java" />
                </div>
              </div>
            </Card>

            {/* 内容5: JPA概念の説明 */}
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">内容5: JPA重要概念</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">JpaRepositoryの標準メソッド</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    JpaRepositoryを継承すると、以下のメソッドが自動的に提供されます。
                  </p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border-collapse">
                      <thead>
                        <tr className="bg-slate-100 dark:bg-slate-800">
                          <th className="border border-slate-300 dark:border-slate-600 px-3 py-2 text-left">メソッド</th>
                          <th className="border border-slate-300 dark:border-slate-600 px-3 py-2 text-left">説明</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-slate-300 dark:border-slate-600 px-3 py-2 font-mono text-xs">findAll()</td>
                          <td className="border border-slate-300 dark:border-slate-600 px-3 py-2">すべてのレコードを取得</td>
                        </tr>
                        <tr className="bg-slate-50 dark:bg-slate-900">
                          <td className="border border-slate-300 dark:border-slate-600 px-3 py-2 font-mono text-xs">findById(id)</td>
                          <td className="border border-slate-300 dark:border-slate-600 px-3 py-2">IDで指定したレコードを取得</td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 dark:border-slate-600 px-3 py-2 font-mono text-xs">save(entity)</td>
                          <td className="border border-slate-300 dark:border-slate-600 px-3 py-2">レコードを保存（新規または更新）</td>
                        </tr>
                        <tr className="bg-slate-50 dark:bg-slate-900">
                          <td className="border border-slate-300 dark:border-slate-600 px-3 py-2 font-mono text-xs">delete(entity)</td>
                          <td className="border border-slate-300 dark:border-slate-600 px-3 py-2">レコードを削除</td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 dark:border-slate-600 px-3 py-2 font-mono text-xs">deleteById(id)</td>
                          <td className="border border-slate-300 dark:border-slate-600 px-3 py-2">IDで指定したレコードを削除</td>
                        </tr>
                        <tr className="bg-slate-50 dark:bg-slate-900">
                          <td className="border border-slate-300 dark:border-slate-600 px-3 py-2 font-mono text-xs">count()</td>
                          <td className="border border-slate-300 dark:border-slate-600 px-3 py-2">レコード数を取得</td>
                        </tr>
                        <tr>
                          <td className="border border-slate-300 dark:border-slate-600 px-3 py-2 font-mono text-xs">exists(id)</td>
                          <td className="border border-slate-300 dark:border-slate-600 px-3 py-2">IDで指定したレコードが存在するか確認</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">JPQLについて</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    JPQL（Java Persistence Query Language）は、JPAで使用されるオブジェクト指向クエリ言語です。
                  </p>
                  <CodeBlock code={`// JPQL例1: すべてのBookを取得
@Query("SELECT b FROM Book b")
List<Book> findAllBooks();

// JPQL例2: 著者で検索
@Query("SELECT b FROM Book b WHERE b.author = :author")
List<Book> findByAuthorJpql(@Param("author") String author);

// JPQL例3: 価格範囲で検索
@Query("SELECT b FROM Book b WHERE b.price BETWEEN :minPrice AND :maxPrice")
List<Book> findByPriceRange(@Param("minPrice") Double minPrice, @Param("maxPrice") Double maxPrice);

// JPQL例4: ソート付き
@Query("SELECT b FROM Book b ORDER BY b.price DESC")
List<Book> findAllBooksOrderByPrice();

// JPQL例5: COUNT
@Query("SELECT COUNT(b) FROM Book b WHERE b.author = :author")
Long countByAuthor(@Param("author") String author);`} language="java" />
                  <p className="text-sm text-muted-foreground mt-4">
                    <strong>重要な違い：</strong> JPQLはSQLとは異なり、テーブル名ではなく<strong>エンティティクラス名</strong>を使用します。
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Optionalについて</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Optionalは、値が存在する場合と存在しない場合を安全に扱うためのクラスです。
                  </p>
                  <CodeBlock code={`// Optionalの使用例

// findByIdはOptional<Book>を返す
Optional<Book> book = bookRepository.findById(1L);

// 方法1: isPresent()で確認
if (book.isPresent()) {
    System.out.println(book.get().getTitle());
}

// 方法2: ifPresent()を使用
book.ifPresent(b -> System.out.println(b.getTitle()));

// 方法3: orElse()でデフォルト値を指定
Book book = bookRepository.findById(1L).orElse(null);

// 方法4: orElseThrow()で例外をスロー
Book book = bookRepository.findById(1L)
    .orElseThrow(() -> new RuntimeException("Book not found"));

// 方法5: map()で変換
Optional<String> title = bookRepository.findById(1L)
    .map(Book::getTitle);`} language="java" />
                </div>
              </div>
            </Card>

            {/* 内容6: 動作確認手順 */}
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">内容6: H2データベース動作確認</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ1: アプリケーション起動</h3>
                  <CodeBlock code={`# プロジェクトディレクトリに移動
cd book-management

# Mavenでビルド・実行
mvn spring-boot:run`} language="bash" />
                  <p className="text-sm text-muted-foreground mt-4">
                    アプリケーション起動時に、以下のログが出力されます：
                  </p>
                  <CodeBlock code={`Hibernate: create table books (id bigint generated by default as identity, author varchar(255) not null, isbn varchar(255) not null unique, price float(53), title varchar(255) not null, primary key (id))
Hibernate: create sequence books_seq start with 1 increment by 1`} language="text" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ2: MVCアプリケーションの動作確認</h3>
                  <ol className="list-decimal list-inside space-y-3 text-sm text-muted-foreground">
                    <li>ブラウザで http://localhost:8080/books にアクセス</li>
                    <li>書籍情報を登録して、一覧に表示されることを確認</li>
                    <li>書籍を編集・削除して、変更がデータベースに反映されることを確認</li>
                  </ol>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ3: H2 Web Consoleでデータベース確認</h3>
                  <ol className="list-decimal list-inside space-y-3 text-sm text-muted-foreground">
                    <li>ブラウザで http://localhost:8080/h2-console にアクセス</li>
                    <li>以下の情報で接続：
                      <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
                        <li>JDBC URL: jdbc:h2:mem:testdb</li>
                        <li>ユーザー名: sa</li>
                        <li>パスワード: （空白）</li>
                      </ul>
                    </li>
                    <li>「Connect」ボタンをクリック</li>
                  </ol>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ4: SQLでデータベースを確認</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    H2 Web Console内で以下のSQLを実行して、データが正しく保存されているか確認します。
                  </p>
                  <CodeBlock code={`-- テーブル構造を確認
DESCRIBE BOOKS;

-- すべてのレコードを取得
SELECT * FROM BOOKS;

-- 著者で検索
SELECT * FROM BOOKS WHERE AUTHOR = '太郎';

-- 価格でソート
SELECT * FROM BOOKS ORDER BY PRICE DESC;

-- レコード数を確認
SELECT COUNT(*) FROM BOOKS;`} language="sql" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ5: REST APIでの動作確認</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    REST API演習2と同じように、APIエンドポイントが動作することを確認します。
                  </p>
                  <CodeBlock code={`# 一覧取得
curl http://localhost:8080/api/v1/books

# 詳細取得
curl http://localhost:8080/api/v1/books/1

# 新規登録
curl -X POST http://localhost:8080/api/v1/books \\
  -H "Content-Type: application/json" \\
  -d '{"title":"新しい本","author":"著者","isbn":"999999","price":2500}'

# 更新
curl -X PUT http://localhost:8080/api/v1/books/1 \\
  -H "Content-Type: application/json" \\
  -d '{"title":"更新した本","author":"新著者","isbn":"888888","price":3000}'

# 削除
curl -X DELETE http://localhost:8080/api/v1/books/1`} language="bash" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">期待される結果</h3>
                  <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                    <li>MVCアプリケーションで登録・編集・削除が正常に動作する</li>
                    <li>H2 Web Consoleでデータベースの内容が確認できる</li>
                    <li>REST APIでCRUD操作が正常に動作する</li>
                    <li>データベースに永続的にデータが保存される</li>
                    <li>SQLクエリでデータを検索・フィルタリングできる</li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>

          {/* サイドバー */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-4">
              <div className="flex items-center gap-3 mb-6">
                <BookOpen className="w-6 h-6 text-primary" />
                <h3 className="text-lg font-semibold text-foreground">学習情報</h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase">学習時間</p>
                  <p className="text-lg font-bold text-foreground">30分</p>
                </div>
                
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase">難易度</p>
                  <p className="text-lg font-bold text-foreground">中級</p>
                </div>

                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase">学習内容</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="px-2 py-1 bg-secondary text-secondary-foreground rounded text-xs">JPA</span>
                    <span className="px-2 py-1 bg-secondary text-secondary-foreground rounded text-xs">H2</span>
                    <span className="px-2 py-1 bg-secondary text-secondary-foreground rounded text-xs">JPQL</span>
                    <span className="px-2 py-1 bg-secondary text-secondary-foreground rounded text-xs">ORM</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* ナビゲーションボタン */}
      <div className="border-t border-border bg-background py-6">
        <div className="container flex justify-between items-center">
          <Button variant="outline" onClick={() => navigate("/learning/2")}>
            ← 学習ページに戻る
          </Button>
          <Button onClick={() => navigate("/learning/2")}>
            次のレッスンへ →
          </Button>
        </div>
      </div>
    </div>
  );
}
