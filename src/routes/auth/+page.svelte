<script lang="ts">
  import { enhance } from '$app/forms';
  import { goto } from '$app/navigation';
  import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle
  } from '$lib/components/ui/card';
  import { Label } from '$lib/components/ui/label';
  import { Input } from '$lib/components/ui/input';
  import { Button } from '$lib/components/ui/button';
  import { Tabs, TabsContent, TabsList, TabsTrigger } from '$lib/components/ui/tabs';

  let email = '';
  let password = '';
  let username = '';
  let isLoading = false;
  let errorMessage = '';

  function handleSignupSubmit() {
    isLoading = true;
    errorMessage = '';
  }

  function handleSignupError(message: string) {
    isLoading = false;
    errorMessage = message;
  }
</script>

<div class="flex min-h-screen items-center justify-center bg-background p-4">
  <Card class="w-full max-w-md">
    <Tabs value="login" class="w-full">
      <CardHeader class="space-y-1 text-center">
        <CardTitle class="text-2xl">Echo</CardTitle>
        <CardDescription>在喧嚣的时代，谁还在真正表达？</CardDescription>
      </CardHeader>

      <TabsList class="mx-6 grid w-[calc(100%-3rem)] grid-cols-2">
        <TabsTrigger value="login">登录</TabsTrigger>
        <TabsTrigger value="register">注册</TabsTrigger>
      </TabsList>

      <form
        method="POST"
        action="?/login"
        use:enhance={() => {
          return async ({ result }) => {
            if (result.type === 'redirect') {
              await goto(result.location);
            } else if (result.type === 'failure') {
              const message = (result.data?.error as string) || '登录失败，请重试。';
              handleSignupError(message);
            }
          };
        }}
      >
        <TabsContent value="login" class="space-y-4 pt-2">
          <CardContent class="space-y-4">
            <div class="space-y-2">
              <Label for="login-email">邮箱</Label>
              <Input
                id="login-email"
                name="email"
                type="email"
                placeholder="m@example.com"
                bind:value={email}
                required
              />
            </div>
            <div class="space-y-2">
              <Label for="login-password">密码</Label>
              <Input
                id="login-password"
                name="password"
                type="password"
                placeholder="请输入密码"
                bind:value={password}
                required
              />
            </div>
            {#if errorMessage}
              <div class="text-sm text-destructive">
                {errorMessage}
              </div>
            {/if}
          </CardContent>
          <CardFooter class="pt-2">
            <Button type="submit" class="w-full">登录</Button>
          </CardFooter>
        </TabsContent>
      </form>

      <form
        method="POST"
        action="?/signup"
        use:enhance={() => {
          handleSignupSubmit();
          return async ({ result }) => {
            if (result.type === 'redirect') {
              await goto(result.location);
            } else if (result.type === 'failure') {
              const message = (result.data?.error as string) || '注册失败，请重试。';
              handleSignupError(message);
            }
          };
        }}
      >
        <TabsContent value="register" class="space-y-4 pt-2">
          <CardContent class="space-y-4">
            {#if errorMessage}
              <div class="text-sm text-destructive">
                {errorMessage}
              </div>
            {/if}
            <div class="space-y-2">
              <Label for="register-username">用户名</Label>
              <Input
                id="register-username"
                name="username"
                type="text"
                placeholder="请输入用户名"
                bind:value={username}
                required
              />
            </div>
            <div class="space-y-2">
              <Label for="register-email">邮箱</Label>
              <Input
                id="register-email"
                name="email"
                type="email"
                placeholder="m@example.com"
                bind:value={email}
                required
              />
            </div>
            <div class="space-y-2">
              <Label for="register-password">密码</Label>
              <Input
                id="register-password"
                name="password"
                type="password"
                placeholder="请输入密码"
                bind:value={password}
                required
              />
            </div>
          </CardContent>
          <CardFooter class="pt-2">
            <Button type="submit" class="w-full" disabled={isLoading}>
              {#if isLoading}
                注册中...
              {:else}
                注册
              {/if}
            </Button>
          </CardFooter>
        </TabsContent>
      </form>
    </Tabs>
  </Card>
</div>
