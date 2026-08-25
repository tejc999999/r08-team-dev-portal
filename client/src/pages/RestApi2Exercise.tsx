import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Copy, Check } from "lucide-react";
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

export default function RestApi2Exercise() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border bg-gradient-to-br from-primary/5 to-transparent py-12">
        <div className="container">
          <Link href="/learning/2" className="text-sm text-primary hover:underline mb-4 inline-block">
            ← 学習ページに戻る
          </Link>
          <h1 className="text-4xl font-bold text-foreground mb-4">REST API演習2</h1>
          <p className="text-lg text-muted-foreground">
            書籍管理システムの実装とRESTful APIの設計
          </p>
        </div>
      </div>

      <div className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {/* 内容1: Mavenプロジェクト作成 */}
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">内容1: SpringBootプロジェクトを作成</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">1. VSCodeでSpringBootのプロジェクト作成</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    VSCodeのコマンドパレット（Ctrl+Shift+P）を開き、「Spring Boot: Create a new Spring Boot Project」を選択します。
                  </p>
                  <p className="text-sm text-muted-foreground mb-4">
                    以下の設定でプロジェクトを作成してください：
                  </p>
                  <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-lg space-y-2 mb-4">
                    <p className="text-sm text-foreground"><strong>groupId:</strong> com.example</p>
                    <p className="text-sm text-foreground"><strong>artifactId:</strong> book-management</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">2. pom.xmlの更新</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    SpringBootの依存関係を追加します。
                  </p>
                  <CodeBlock code={`<parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>3.0.0</version>
</parent>

<dependencies>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
    
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-thymeleaf</artifactId>
    </dependency>
    
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-devtools</artifactId>
        <scope>runtime</scope>
    </dependency>
</dependencies>`} language="xml" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">3. プロジェクト構造</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    以下のディレクトリ構造を作成します。
                  </p>
                  <CodeBlock code={`src/main/java/com/example/
├── BookManagementApplication.java
├── controller/
│   ├── BookController.java
│   └── BookApiController.java
├── service/
│   └── BookService.java
├── repository/
│   └── BookRepository.java
└── model/
    └── Book.java

src/main/resources/
├── templates/
│   ├── books.html
│   └── edit.html
└── application.properties`} language="text" />
                </div>
              </div>
            </Card>

            {/* 内容2: MVCアプリケーション実装 */}
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">内容2: 書籍管理MVCアプリケーション</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Book.java（モデルクラス）</h3>
                  <CodeBlock code={`package com.example.model;

public class Book {
    private Long id;
    private String title;
    private String author;
    private String isbn;
    private Double price;

    // コンストラクタ
    public Book() {}

    public Book(Long id, String title, String author, String isbn, Double price) {
        this.id = id;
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
}`} language="java" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">BookRepository.java（リポジトリ）</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    データベースの代わりにコレクションを使用してデータを管理します。
                  </p>
                  <CodeBlock code={`package com.example.repository;

import com.example.model.Book;
import org.springframework.stereotype.Repository;
import java.util.*;
import java.util.concurrent.atomic.AtomicLong;

@Repository
public class BookRepository {
    private final Map<Long, Book> books = new HashMap<>();
    private final AtomicLong idCounter = new AtomicLong(1);

    public BookRepository() {
        // 初期データ
        books.put(1L, new Book(1L, "Spring入門", "太郎", "978-1234567890", 3000.0));
        books.put(2L, new Book(2L, "Java完全ガイド", "花子", "978-0987654321", 4500.0));
    }

    public List<Book> findAll() {
        return new ArrayList<>(books.values());
    }

    public Optional<Book> findById(Long id) {
        return Optional.ofNullable(books.get(id));
    }

    public Book save(Book book) {
        if (book.getId() == null) {
            book.setId(idCounter.getAndIncrement());
        }
        books.put(book.getId(), book);
        return book;
    }

    public void deleteById(Long id) {
        books.remove(id);
    }
}`} language="java" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">BookService.java（サービス層）</h3>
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
}`} language="java" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">BookController.java（MVCコントローラ）</h3>
                  <CodeBlock code={`package com.example.controller;

import com.example.model.Book;
import com.example.service.BookService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
@RequestMapping("/books")
public class BookController {
    @Autowired
    private BookService bookService;

    // ページA: 一覧表示
    @GetMapping
    public String listBooks(Model model) {
        model.addAttribute("books", bookService.getAllBooks());
        model.addAttribute("newBook", new Book());
        return "books";
    }

    // 書籍登録（POST）
    @PostMapping("/create")
    public String createBook(@ModelAttribute Book book) {
        bookService.createBook(book);
        return "redirect:/books";
    }

    // ページB: 編集画面表示
    @GetMapping("/edit")
    public String editBookForm(@RequestParam Long id, Model model) {
        Book book = bookService.getBookById(id).orElse(null);
        if (book != null) {
            model.addAttribute("book", book);
            return "edit";
        }
        return "redirect:/books";
    }

    // 書籍更新（POST）
    @PostMapping("/edit")
    public String updateBook(@RequestParam Long id, @ModelAttribute Book bookDetails) {
        bookService.updateBook(id, bookDetails);
        return "redirect:/books";
    }

    // 書籍削除（POST）
    @PostMapping("/delete")
    public String deleteBook(@RequestParam Long id) {
        bookService.deleteBook(id);
        return "redirect:/books";
    }
}`} language="java" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">books.html（ページA）</h3>
                  <CodeBlock code={`<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head>
    <meta charset="UTF-8">
    <title>書籍管理</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .form-group { margin-bottom: 15px; }
        label { display: block; margin-bottom: 5px; font-weight: bold; }
        input { padding: 8px; width: 200px; }
        button { padding: 8px 15px; background-color: #007bff; color: white; border: none; cursor: pointer; }
        button:hover { background-color: #0056b3; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
        th { background-color: #f2f2f2; }
        .action-btn { padding: 5px 10px; margin-right: 5px; }
        .delete-btn { background-color: #dc3545; }
        .delete-btn:hover { background-color: #c82333; }
        .edit-btn { background-color: #28a745; }
        .edit-btn:hover { background-color: #218838; }
    </style>
</head>
<body>
    <h1>書籍管理システム</h1>

    <h2>新規書籍登録</h2>
    <form th:action="@{/books/create}" method="post">
        <div class="form-group">
            <label>タイトル:</label>
            <input type="text" name="title" required>
        </div>
        <div class="form-group">
            <label>著者:</label>
            <input type="text" name="author" required>
        </div>
        <div class="form-group">
            <label>ISBN:</label>
            <input type="text" name="isbn" required>
        </div>
        <div class="form-group">
            <label>価格:</label>
            <input type="number" name="price" step="0.01" required>
        </div>
        <button type="submit">登録</button>
    </form>

    <h2>書籍一覧</h2>
    <table th:if="\${books.size() > 0}">
        <thead>
            <tr>
                <th>ID</th>
                <th>タイトル</th>
                <th>著者</th>
                <th>ISBN</th>
                <th>価格</th>
                <th>操作</th>
            </tr>
        </thead>
        <tbody>
            <tr th:each="book : \${books}">
                <td th:text="\${book.id}"></td>
                <td th:text="\${book.title}"></td>
                <td th:text="\${book.author}"></td>
                <td th:text="\${book.isbn}"></td>
                <td th:text="\${book.price}"></td>
                <td>
                    <a th:href="@{/books/edit(id=\${book.id})}">
                        <button class="action-btn edit-btn">編集</button>
                    </a>
                    <form th:action="@{/books/delete(id=\${book.id})}" method="post" style="display:inline;">
                        <button type="submit" class="action-btn delete-btn" onclick="return confirm('削除しますか？')">削除</button>
                    </form>
                </td>
            </tr>
        </tbody>
    </table>
    <p th:if="\${books.size() == 0}">登録された書籍がありません</p>
</body>
</html>`} language="html" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">edit.html（ページB）</h3>
                  <CodeBlock code={`<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head>
    <meta charset="UTF-8">
    <title>書籍編集</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .form-group { margin-bottom: 15px; }
        label { display: block; margin-bottom: 5px; font-weight: bold; }
        input { padding: 8px; width: 200px; }
        button { padding: 8px 15px; margin-right: 10px; cursor: pointer; }
        .update-btn { background-color: #28a745; color: white; border: none; }
        .update-btn:hover { background-color: #218838; }
        .back-btn { background-color: #6c757d; color: white; border: none; }
        .back-btn:hover { background-color: #5a6268; }
    </style>
</head>
<body>
    <h1>書籍編集</h1>

    <form th:action="@{/books/edit(id=\${book.id})}" method="post">
        <div class="form-group">
            <label>タイトル:</label>
            <input type="text" name="title" th:value="\${book.title}" required>
        </div>
        <div class="form-group">
            <label>著者:</label>
            <input type="text" name="author" th:value="\${book.author}" required>
        </div>
        <div class="form-group">
            <label>ISBN:</label>
            <input type="text" name="isbn" th:value="\${book.isbn}" required>
        </div>
        <div class="form-group">
            <label>価格:</label>
            <input type="number" name="price" step="0.01" th:value="\${book.price}" required>
        </div>
        <button type="submit" class="update-btn">更新</button>
        <a th:href="@{/books}">
            <button type="button" class="back-btn">戻る</button>
        </a>
    </form>
</body>
</html>`} language="html" />
                </div>
              </div>
            </Card>

            {/* 内容3: RESTful API実装 */}
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">内容3: RESTful API実装</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">BookApiController.java</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    JSONデータをやり取りするRESTful APIコントローラです。
                  </p>
                  <CodeBlock code={`package com.example.controller;

import com.example.model.Book;
import com.example.service.BookService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/v1/books")
@CrossOrigin(origins = "*")
public class BookApiController {
    @Autowired
    private BookService bookService;

    // 一覧取得: GET /api/v1/books
    @GetMapping
    public ResponseEntity<List<Book>> getAllBooks() {
        List<Book> books = bookService.getAllBooks();
        return ResponseEntity.ok(books);
    }

    // 詳細取得: GET /api/v1/books/{id}
    @GetMapping("/{id}")
    public ResponseEntity<Book> getBookById(@PathVariable Long id) {
        Optional<Book> book = bookService.getBookById(id);
        if (book.isPresent()) {
            return ResponseEntity.ok(book.get());
        }
        return ResponseEntity.notFound().build();
    }

    // 新規登録: POST /api/v1/books
    @PostMapping
    public ResponseEntity<Book> createBook(@RequestBody Book book) {
        Book createdBook = bookService.createBook(book);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdBook);
    }

    // 更新: PUT /api/v1/books/{id}
    @PutMapping("/{id}")
    public ResponseEntity<Book> updateBook(@PathVariable Long id, @RequestBody Book bookDetails) {
        Book updatedBook = bookService.updateBook(id, bookDetails);
        if (updatedBook != null) {
            return ResponseEntity.ok(updatedBook);
        }
        return ResponseEntity.notFound().build();
    }

    // 更新: PATCH /api/v1/books/{id}
    @PatchMapping("/{id}")
    public ResponseEntity<Book> patchBook(@PathVariable Long id, @RequestBody Book bookDetails) {
        Book updatedBook = bookService.updateBook(id, bookDetails);
        if (updatedBook != null) {
            return ResponseEntity.ok(updatedBook);
        }
        return ResponseEntity.notFound().build();
    }

    // 削除: DELETE /api/v1/books/{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBook(@PathVariable Long id) {
        Optional<Book> book = bookService.getBookById(id);
        if (book.isPresent()) {
            bookService.deleteBook(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}`} language="java" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">APIのテスト方法</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    curlコマンドでAPIをテストできます。
                  </p>
                  <CodeBlock code={`# 一覧取得
curl http://localhost:8080/api/v1/books

# 詳細取得（ID=1）
curl http://localhost:8080/api/v1/books/1

# 新規登録
curl -X POST http://localhost:8080/api/v1/books \\
  -H "Content-Type: application/json" \\
  -d '{"title":"新しい本","author":"著者","isbn":"123456","price":2000}'

# 更新（ID=1）
curl -X PUT http://localhost:8080/api/v1/books/1 \\
  -H "Content-Type: application/json" \\
  -d '{"title":"更新した本","author":"新著者","isbn":"654321","price":2500}'

# 削除（ID=1）
curl -X DELETE http://localhost:8080/api/v1/books/1`} language="bash" />
                </div>
              </div>
            </Card>

            {/* 内容4: アプリの挙動確認 */}
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">内容4: アプリの挙動確認</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">アプリケーション起動</h3>
                  <CodeBlock code={`# プロジェクトディレクトリに移動
cd book-management

# Mavenでビルド・実行
mvn spring-boot:run`} language="bash" />
                  <p className="text-sm text-muted-foreground mt-4">
                    アプリケーションが起動すると、http://localhost:8080/books にアクセスできます。
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">動作確認手順</h3>
                  <ol className="list-decimal list-inside space-y-3 text-sm text-muted-foreground">
                    <li>ブラウザで http://localhost:8080/books にアクセスして、ページAを表示</li>
                    <li>「新規書籍登録」フォームに書籍情報を入力して「登録」ボタンを押す</li>
                    <li>登録した書籍が「書籍一覧」に表示されることを確認</li>
                    <li>「編集」ボタンを押してページBに遷移し、書籍情報を変更</li>
                    <li>「更新」ボタンを押してページAに戻り、変更が反映されたことを確認</li>
                    <li>「削除」ボタンを押して書籍を削除し、一覧から消えることを確認</li>
                    <li>curlコマンドでRESTful APIをテストして、JSONデータの取得・登録・更新・削除が動作することを確認</li>
                  </ol>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">期待される結果</h3>
                  <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                    <li>ページAで書籍の登録・一覧表示・編集・削除が正常に動作する</li>
                    <li>ページBで書籍情報の編集が正常に動作し、「更新」で反映、「戻る」で変更なしで戻る</li>
                    <li>RESTful APIで全CRUD操作（Create、Read、Update、Delete）が正常に動作する</li>
                    <li>APIレスポンスがJSON形式で返される</li>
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
                    <span className="px-2 py-1 bg-secondary text-secondary-foreground rounded text-xs">CRUD操作</span>
                    <span className="px-2 py-1 bg-secondary text-secondary-foreground rounded text-xs">REST API</span>
                    <span className="px-2 py-1 bg-secondary text-secondary-foreground rounded text-xs">JSON</span>
                    <span className="px-2 py-1 bg-secondary text-secondary-foreground rounded text-xs">MVC</span>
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
