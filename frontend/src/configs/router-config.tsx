import { BrowserRouter, Route, Routes } from "react-router-dom";

import { Toaster } from "@/components/ui/sonner";
import AppLayout from "@/components/layout/app-layout";
import ErrorPage from "@/pages/error/error-page";
import AllowedBy, { RequireAuth } from "./rbac-config";

import LoginPage from "@/pages/auth/login-page";
import SignupPage from "@/pages/auth/signup-page";
import ProfileEditPage from "@/pages/auth/profile-edit.page";
import ForgotPassword from "@/pages/auth/forgot-password";
import ResetPassword from "@/pages/auth/reset-password";

import HomePage from "@/pages/home/home-page";
import PostDetailPage from "@/pages/post/post-detail-page";
import PostListPage from "@/pages/post/post-list.page";
import PostAddPage from "@/pages/post/post-add.page";
import PostEditPage from "@/pages/post/post-edit.page";

import CategoryListPage from "@/pages/category/category-list.page";
import CategoryPostsPage from "@/pages/category/category-posts.page";
import CategoryManagePage from "@/pages/category/category-manage.page";

import TagListPage from "@/pages/tag/tag-list.page";
import TagPostsPage from "@/pages/tag/tag-posts.page";

import BookmarkListPage from "@/pages/bookmark/bookmark-list.page";
import AuthorPage from "@/pages/author/author-page";

const RouterConfig = () => {
  return (
    <>
      <Toaster />
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            {/* Public */}
            <Route path="/" element={<HomePage />} />
            <Route path="/posts/:slug" element={<PostDetailPage />} />
            <Route path="/categories" element={<CategoryListPage />} />
            <Route path="/categories/:slug" element={<CategoryPostsPage />} />
            <Route path="/tags" element={<TagListPage />} />
            <Route path="/tags/:slug" element={<TagPostsPage />} />
            <Route path="/authors/:id" element={<AuthorPage />} />

            <Route path="/login" element={<LoginPage />} />
            <Route path="/sign-up" element={<SignupPage />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />

            {/* Any logged-in user */}
            <Route
              path="/dashboard/posts"
              element={
                <RequireAuth>
                  <PostListPage />
                </RequireAuth>
              }
            />
            <Route
              path="/dashboard/posts/new"
              element={
                <RequireAuth>
                  <PostAddPage />
                </RequireAuth>
              }
            />
            <Route
              path="/dashboard/posts/:postId/edit"
              element={
                <RequireAuth>
                  <PostEditPage />
                </RequireAuth>
              }
            />
            <Route
              path="/bookmarks"
              element={
                <RequireAuth>
                  <BookmarkListPage />
                </RequireAuth>
              }
            />
            <Route
              path="/profile/:id"
              element={
                <RequireAuth>
                  <ProfileEditPage />
                </RequireAuth>
              }
            />

            {/* Admin only */}
            <Route path="/admin/categories" element={<AllowedBy role={["admin"]} component={<CategoryManagePage />} />} />

            <Route path="*" element={<ErrorPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default RouterConfig;
