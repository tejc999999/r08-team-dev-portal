import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertCircle, Copy, Check } from 'lucide-react';

const SpringSecurityExercise: React.FC = () => {
  const [, navigate] = useLocation();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const CodeBlock = ({
    code,
    language,
  }: {
    code: string;
    language: string;
  }) => {
    const id = Math.random().toString(36).substr(2, 9);
    return (
      <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm overflow-x-auto mb-4 relative">
        <button
          onClick={() => copyToClipboard(code, id)}
          className="absolute top-2 right-2 p-2 bg-gray-700 hover:bg-gray-600 rounded transition"
          title="コピー"
        >
          {copiedCode === id ? (
            <Check className="w-4 h-4 text-green-400" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </button>
        <pre className="whitespace-pre-wrap break-words pr-8">{code}</pre>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border bg-gradient-to-br from-primary/5 to-transparent py-12">
        <div className="container">
          <Link href="/learning/2" className="text-sm text-primary hover:underline mb-4 inline-block">
            ← 学習ページに戻る
          </Link>
          <h1 className="text-4xl font-bold text-foreground mb-4">SpringSecurity演習</h1>
          <p className="text-lg text-muted-foreground">
            認証・認可とセキュリティ機能の実装
          </p>
        </div>
      </div>

      <div className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {/* 内容1: 注意書き */}
            <Card className="p-8 mb-8 border-orange-200 bg-orange-50 dark:bg-orange-950 dark:border-orange-800">
              <div className="flex gap-4">
                <AlertCircle className="w-6 h-6 text-orange-600 dark:text-orange-400 flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-2xl font-bold text-orange-900 dark:text-orange-100 mb-4">内容1: 重要な注意書き</h2>
                  <p className="text-sm text-orange-800 dark:text-orange-200 mb-4">
                    このコンテンツは、<strong>「9.Spring Data演習」（/spring-data-exercise）の内容でプロジェクトが作成されている前提</strong>です。
                  </p>
                  <p className="text-sm text-orange-800 dark:text-orange-200">
                    Spring Data演習で作成したプロジェクト（H2またはMySQL使用）をベースに、Spring Securityを使用した認証・認可機能を追加します。
                  </p>
                </div>
              </div>
            </Card>

            {/* 内容2: 認証と認可の説明 */}
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">内容2: 認証と認可の説明</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">認証（Authentication）</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    認証は、ユーザーが本人であることを確認するプロセスです。ユーザー名とパスワードの入力により、本人確認を行います。
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">認可（Authorization）</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    認可は、認証されたユーザーが何をできるかを決定するプロセスです。ユーザーの権限（ROLE）に基づいて、アクセス可能なリソースを制限します。
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">認証と認可の流れ</h3>
                  <CodeBlock code={`1. ユーザーがログイン画面にアクセス
   ↓
2. ユーザー名とパスワードを入力して送信
   ↓
3. システムがユーザー情報をデータベースで確認（認証）
   ↓
4. 認証成功 → セッションを作成してクッキーに保存
   ↓
5. ユーザーが他のページにアクセス
   ↓
6. システムがセッションを確認し、ユーザーの権限をチェック（認可）
   ↓
7. 権限がある場合のみページを表示`} language="text" />
                </div>
              </div>
            </Card>

            {/* 内容3: セッション管理、CSRF対応、ブラウザセキュリティ */}
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">内容3: SpringBootのセキュリティ機能</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">セッション管理</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    セッションは、ユーザーがログイン後、複数のリクエスト間でユーザー情報を保持するための仕組みです。
                  </p>
                  <CodeBlock code={`セッションの流れ：
1. ログイン成功 → サーバーがセッションIDを生成
2. セッションIDをクッキーに保存してクライアントに送信
3. クライアントは以降のリクエストでクッキーを自動送信
4. サーバーがセッションIDからユーザー情報を取得
5. ログアウト → セッションを削除`} language="text" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">CSRF（クロスサイトリクエストフォージェリ）対応</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    CSRFは、他のサイトから不正なリクエストを送信される攻撃です。Spring Securityはデフォルトでこれに対応しています。
                  </p>
                  <CodeBlock code={`CSRF対応の仕組み：
1. フォーム送信時にCSRFトークンを含める
2. サーバーがトークンの有効性を確認
3. 有効なトークンのみリクエストを処理

Thymeleafでの実装：
<form th:action="@{/login}" method="post">
    <input type="hidden" th:name="\${_csrf.parameterName}" th:value="\${_csrf.token}" />
    <!-- フォーム要素 -->
</form>`} language="html" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ブラウザセキュリティ機能連携</h3>
                  <p className="text-sm text-muted-foreground">
                    Spring Securityは、HTTPヘッダーを設定してブラウザのセキュリティ機能を有効化します。
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">セキュリティ関連ライブラリ</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Spring Securityを使用するために、pom.xmlに以下の依存関係を追加してください。
                  </p>
                  <CodeBlock code={`<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-security</artifactId>
</dependency>`} language="xml" />
                </div>
              </div>
            </Card>

            {/* 内容4: UserDetails関連インターフェース */}
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">内容4: UserDetails関連インターフェース</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">UserDetailsインターフェース</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Spring Securityがユーザー情報を取得するためのインターフェース。
                  </p>
                  <CodeBlock code={`public interface UserDetails extends Serializable {
    Collection<? extends GrantedAuthority> getAuthorities();
    String getPassword();
    String getUsername();
    boolean isAccountNonExpired();
    boolean isAccountNonLocked();
    boolean isCredentialsNonExpired();
    boolean isEnabled();
}`} language="java" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Userクラス（実装例）</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    UserDetailsインターフェースを実装したクラス。
                  </p>
                  <CodeBlock code={`package com.example.model;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import jakarta.persistence.*;
import java.util.Collection;
import java.util.Collections;

@Entity
@Table(name = "users")
public class User implements UserDetails {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String username;

    @Column(nullable = false)
    private String password;

    @Column(nullable = false)
    private String role;  // ROLE_USER, ROLE_ADMIN

    @Column(nullable = false)
    private boolean enabled = true;

    // コンストラクタ
    public User() {}

    public User(String username, String password, String role) {
        this.username = username;
        this.password = password;
        this.role = role;
    }

    // UserDetailsインターフェース実装
    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return Collections.singletonList(new SimpleGrantedAuthority(role));
    }

    @Override
    public String getPassword() {
        return password;
    }

    @Override
    public String getUsername() {
        return username;
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return enabled;
    }

    // Getter/Setter
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
    public void setUsername(String username) { this.username = username; }
    public void setPassword(String password) { this.password = password; }
    public void setEnabled(boolean enabled) { this.enabled = enabled; }
}`} language="java" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">UserDetailsServiceインターフェース</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    ユーザー情報をデータベースから取得するサービス。
                  </p>
                  <CodeBlock code={`public interface UserDetailsService {
    UserDetails loadUserByUsername(String username) throws UsernameNotFoundException;
}

// 実装例
@Service
public class CustomUserDetailsService implements UserDetailsService {
    @Autowired
    private UserRepository userRepository;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        User user = userRepository.findByUsername(username)
            .orElseThrow(() -> new UsernameNotFoundException("ユーザーが見つかりません: " + username));
        return user;
    }
}`} language="java" />
                </div>
              </div>
            </Card>

            {/* 内容5: ログインユーザ作成画面 */}
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">内容5: ログインユーザ作成画面の実装</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ1: UserRepositoryを作成</h3>
                  <CodeBlock code={`package com.example.repository;

import com.example.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUsername(String username);
}`} language="java" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ2: UserServiceを作成</h3>
                  <CodeBlock code={`package com.example.service;

import com.example.model.User;
import com.example.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public void registerUser(String username, String password, String role) {
        // ユーザー名の重複チェック
        if (userRepository.findByUsername(username).isPresent()) {
            throw new RuntimeException("ユーザー名は既に使用されています");
        }

        // パスワードをハッシュ化
        String encodedPassword = passwordEncoder.encode(password);

        // ユーザーを作成して保存
        User user = new User(username, encodedPassword, role);
        userRepository.save(user);
    }
}`} language="java" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ3: SecurityConfigを作成</h3>
                  <CodeBlock code={`package com.example.config;

import com.example.service.CustomUserDetailsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
public class SecurityConfig {
    @Autowired
    private CustomUserDetailsService userDetailsService;

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public DaoAuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider authProvider = new DaoAuthenticationProvider();
        authProvider.setUserDetailsService(userDetailsService);
        authProvider.setPasswordEncoder(passwordEncoder());
        return authProvider;
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration authConfig) throws Exception {
        return authConfig.getAuthenticationManager();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .authorizeHttpRequests(authz -> authz
                .requestMatchers("/register", "/login", "/webjars/**").permitAll()
                .anyRequest().authenticated()
            )
            .formLogin(form -> form
                .loginPage("/login")
                .defaultSuccessUrl("/books", true)
                .permitAll()
            )
            .logout(logout -> logout
                .logoutSuccessUrl("/login")
                .permitAll()
            )
            .csrf(csrf -> csrf.disable())
            .authenticationProvider(authenticationProvider());

        return http.build();
    }
}`} language="java" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ4: ユーザ作成画面のHTML</h3>
                  <CodeBlock code={`<!-- register.html -->
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head>
    <meta charset="UTF-8">
    <title>ユーザ登録</title>
    <link rel="stylesheet" href="/webjars/bootstrap/5.3.0/css/bootstrap.min.css">
</head>
<body>
    <div class="container mt-5">
        <div class="row justify-content-center">
            <div class="col-md-6">
                <div class="card">
                    <div class="card-header bg-primary text-white">
                        <h4 class="mb-0">ユーザ登録</h4>
                    </div>
                    <div class="card-body">
                        <div th:if="\${error}" class="alert alert-danger" role="alert">
                            <span th:text="\${error}"></span>
                        </div>

                        <form th:action="@{/register}" method="post">
                            <div class="mb-3">
                                <label for="username" class="form-label">ユーザー名</label>
                                <input type="text" class="form-control" id="username" name="username" required>
                            </div>

                            <div class="mb-3">
                                <label for="password" class="form-label">パスワード</label>
                                <input type="password" class="form-control" id="password" name="password" required>
                            </div>

                            <div class="mb-3">
                                <label for="role" class="form-label">ユーザタイプ</label>
                                <select class="form-select" id="role" name="role" required>
                                    <option value="">選択してください</option>
                                    <option value="ROLE_USER">一般ユーザー</option>
                                    <option value="ROLE_ADMIN">管理ユーザー</option>
                                </select>
                            </div>

                            <button type="submit" class="btn btn-primary w-100">登録</button>
                        </form>

                        <hr>
                        <p class="text-center">
                            <a href="/login">ログイン画面へ</a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</body>
</html>`} language="html" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ5: Controllerを作成</h3>
                  <CodeBlock code={`package com.example.controller;

import com.example.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;

@Controller
public class AuthController {
    @Autowired
    private UserService userService;

    // ユーザ作成画面表示
    @GetMapping("/register")
    public String registerForm() {
        return "register";
    }

    // ユーザ作成処理
    @PostMapping("/register")
    public String registerUser(@RequestParam String username, 
                               @RequestParam String password,
                               @RequestParam String role,
                               Model model) {
        try {
            userService.registerUser(username, password, role);
        } catch (RuntimeException e) {
            model.addAttribute("error", e.getMessage());
            return "register";
        }

        return "redirect:/login";
    }

    // ログイン画面表示
    @GetMapping("/login")
    public String loginForm() {
        return "login";
    }
}`} language="java" />
                </div>
              </div>
            </Card>

            {/* 内容6: ログイン画面の実装 */}
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">内容6: ログイン画面の実装</h2>
              
              <div className="space-y-6">
                <p className="text-sm text-muted-foreground">
                  「ログインユーザ作成画面」とログイン画面以外のすべての画面はログインしないと表示できないようにします。
                </p>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ログイン画面のHTML</h3>
                  <CodeBlock code={`<!-- login.html -->
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head>
    <meta charset="UTF-8">
    <title>ログイン</title>
    <link rel="stylesheet" href="/webjars/bootstrap/5.3.0/css/bootstrap.min.css">
</head>
<body>
    <div class="container mt-5">
        <div class="row justify-content-center">
            <div class="col-md-6">
                <div class="card">
                    <div class="card-header bg-primary text-white">
                        <h4 class="mb-0">ログイン</h4>
                    </div>
                    <div class="card-body">
                        <div th:if="\${param.error}" class="alert alert-danger" role="alert">
                            ユーザー名またはパスワードが間違っています
                        </div>

                        <form th:action="@{/login}" method="post">
                            <div class="mb-3">
                                <label for="username" class="form-label">ユーザー名</label>
                                <input type="text" class="form-control" id="username" name="username" required>
                            </div>

                            <div class="mb-3">
                                <label for="password" class="form-label">パスワード</label>
                                <input type="password" class="form-control" id="password" name="password" required>
                            </div>

                            <button type="submit" class="btn btn-primary w-100">ログイン</button>
                        </form>

                        <hr>
                        <p class="text-center">
                            ユーザーをお持ちでない方は<a href="/register">こちら</a>から登録してください
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</body>
</html>`} language="html" />
                </div>
              </div>
            </Card>

            {/* 内容7: ログイン機能の正常動作確認 */}
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">内容7: ログイン機能の正常動作確認</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">テストケース1: ユーザ登録</h3>
                  <CodeBlock code={`1. http://localhost:8080/register にアクセス
2. 以下の情報を入力：
   - ユーザー名: testuser
   - パスワード: password123
   - ユーザタイプ: 一般ユーザー
3. 登録ボタンをクリック
4. ログイン画面にリダイレクトされることを確認`} language="text" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">テストケース2: ログイン成功</h3>
                  <CodeBlock code={`1. ログイン画面で以下を入力：
   - ユーザー名: testuser
   - パスワード: password123
2. ログインボタンをクリック
3. /books ページにリダイレクトされることを確認
4. セッションが作成されていることを確認（ブラウザのクッキーを確認）`} language="text" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">テストケース3: ログイン失敗</h3>
                  <CodeBlock code={`1. ログイン画面で以下を入力：
   - ユーザー名: testuser
   - パスワード: wrongpassword
2. ログインボタンをクリック
3. エラーメッセージが表示されることを確認
4. ログイン画面に留まることを確認`} language="text" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">テストケース4: 認証なしでのアクセス</h3>
                  <CodeBlock code={`1. ログアウト状態で http://localhost:8080/books にアクセス
2. ログイン画面にリダイレクトされることを確認
3. ログイン後に /books にアクセスできることを確認`} language="text" />
                </div>
              </div>
            </Card>

            {/* 内容8: ROLEの説明 */}
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">内容8: ROLEの説明</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ROLEとは</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    ROLEは、ユーザーが持つ権限を表す文字列です。Spring Securityでは、ROLEを使用して、ユーザーがアクセスできるリソースを制御します。
                  </p>
                  <CodeBlock code={`一般的なROLE：
- ROLE_USER: 一般ユーザー権限
- ROLE_ADMIN: 管理者権限
- ROLE_MODERATOR: モデレーター権限

ROLEの命名規則：
- 「ROLE_」で始まる
- 大文字で記述
- 複数の権限を持つことも可能`} language="text" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ROLEベースのアクセス制御</h3>
                  <CodeBlock code={`@Configuration
@EnableWebSecurity
public class SecurityConfig {
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .authorizeHttpRequests(authz -> authz
                .requestMatchers("/register", "/login").permitAll()
                .requestMatchers("/admin/**").hasRole("ADMIN")
                .requestMatchers("/user/**").hasAnyRole("USER", "ADMIN")
                .anyRequest().authenticated()
            )
            .formLogin(form -> form.loginPage("/login").permitAll())
            .logout(logout -> logout.permitAll());

        return http.build();
    }
}`} language="java" />
                </div>
              </div>
            </Card>

            {/* 内容9: ユーザタイプ選択機能 */}
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">内容9: ユーザ作成時のユーザタイプ選択</h2>
              
              <div className="space-y-6">
                <p className="text-sm text-muted-foreground">
                  内容5で実装したユーザ作成画面で、「一般ユーザー」と「管理ユーザー」を選択できるようにしました。
                </p>
                <CodeBlock code={`ユーザ作成画面のHTML（抜粋）：
<div class="mb-3">
    <label for="role" class="form-label">ユーザタイプ</label>
    <select class="form-select" id="role" name="role" required>
        <option value="">選択してください</option>
        <option value="ROLE_USER">一般ユーザー</option>
        <option value="ROLE_ADMIN">管理ユーザー</option>
    </select>
</div>

Controllerの処理：
@PostMapping("/register")
public String registerUser(@RequestParam String username, 
                           @RequestParam String password,
                           @RequestParam String role,
                           Model model) {
    userService.registerUser(username, password, role);
    return "redirect:/login";
}`} language="java" />
              </div>
            </Card>

            {/* 内容10: 管理ユーザのみ表示される内容 */}
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">内容10: 管理ユーザのみ表示される内容</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ1: 管理画面へのアクセス制御</h3>
                  <CodeBlock code={`@Controller
@RequestMapping("/admin")
public class AdminController {
    @GetMapping("/dashboard")
    public String adminDashboard() {
        return "admin/dashboard";
    }
}`} language="java" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">ステップ2: 管理画面のHTML</h3>
                  <CodeBlock code={`<!-- admin/dashboard.html -->
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org" 
      xmlns:sec="http://www.thymeleaf.org/extras/spring-security">
<head>
    <meta charset="UTF-8">
    <title>管理画面</title>
    <link rel="stylesheet" href="/webjars/bootstrap/5.3.0/css/bootstrap.min.css">
</head>
<body>
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
        <div class="container">
            <span class="navbar-brand">書籍管理システム</span>
            <span class="navbar-text text-white ms-auto">
                ユーザー: <span sec:authentication="name"></span>
            </span>
        </div>
    </nav>

    <div class="container mt-5">
        <div class="alert alert-warning" role="alert">
            <h4>管理者専用ページ</h4>
            <p>このページは管理ユーザーのみがアクセスできます。</p>
        </div>

        <div class="card">
            <div class="card-header bg-danger text-white">
                <h5 class="mb-0">管理機能</h5>
            </div>
            <div class="card-body">
                <ul class="list-group">
                    <li class="list-group-item">
                        <a href="/admin/users">ユーザー管理</a>
                    </li>
                    <li class="list-group-item">
                        <a href="/admin/logs">システムログ</a>
                    </li>
                    <li class="list-group-item">
                        <a href="/admin/settings">システム設定</a>
                    </li>
                </ul>
            </div>
        </div>

        <div class="mt-3">
            <a href="/books" class="btn btn-secondary">戻る</a>
        </div>
    </div>
</body>
</html>`} language="html" />
                </div>
              </div>
            </Card>

            {/* 内容11: 権限によって表示が変わることを確認 */}
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">内容11: 権限によって表示が変わることを確認</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">テストケース1: 一般ユーザーでログイン</h3>
                  <CodeBlock code={`1. /register でユーザー登録
   - ユーザー名: generaluser
   - パスワード: password123
   - ユーザタイプ: 一般ユーザー

2. /login でログイン
   - ユーザー名: generaluser
   - パスワード: password123

3. /books ページにアクセス可能
4. /admin/dashboard にアクセスしようとする
   → アクセス拒否またはエラーページが表示される`} language="text" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">テストケース2: 管理ユーザーでログイン</h3>
                  <CodeBlock code={`1. /register でユーザー登録
   - ユーザー名: adminuser
   - パスワード: password123
   - ユーザタイプ: 管理ユーザー

2. /login でログイン
   - ユーザー名: adminuser
   - パスワード: password123

3. /books ページにアクセス可能
4. /admin/dashboard にアクセス可能
   → 管理画面が表示される`} language="text" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">テストケース3: 権限チェック</h3>
                  <CodeBlock code={`1. 一般ユーザーでログイン
2. ブラウザのコンソールで以下を実行：
   - fetch('/admin/dashboard')
   - 403 Forbidden が返されることを確認

3. 管理ユーザーでログイン
4. ブラウザのコンソールで以下を実行：
   - fetch('/admin/dashboard')
   - 200 OK が返されることを確認`} language="text" />
                </div>
              </div>
            </Card>

            {/* ナビゲーション */}
            <div className="flex gap-4 mt-8">
              <Button variant="outline" onClick={() => navigate("/learning/2")} className="flex-1">
                学習ページに戻る
              </Button>
            </div>
          </div>

          {/* サイドバー */}
          <div>
            <Card className="p-6 border-border sticky top-20">
              <h3 className="text-lg font-bold text-foreground mb-4">このコンテンツについて</h3>
              <div className="space-y-4 text-sm text-muted-foreground">
                <div>
                  <p className="font-semibold text-foreground mb-2">難易度</p>
                  <p>上級</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-2">所要時間</p>
                  <p>約20分</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-2">前提知識</p>
                  <p>Spring Data演習の完了</p>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-2">学習目標</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>認証・認可の実装</li>
                    <li>ユーザー管理</li>
                    <li>セッション管理</li>
                    <li>権限ベースのアクセス制御</li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpringSecurityExercise;
