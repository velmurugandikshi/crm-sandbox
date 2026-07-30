import { lazy, Suspense } from 'react'
import { Box, CircularProgress } from '@mui/material'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from '../layouts'

const ActivitiesDashboard = lazy(() => import('../pages/activities/ActivitiesDashboard'))
const ActivitiesListPage = lazy(() => import('../pages/activities/ActivitiesListPage'))
const CreateActivity = lazy(() => import('../pages/activities/CreateActivity'))
const ModuleRoutePage = lazy(() => import('../pages/shared/ModuleRoutePage'))
const GeneralPage = lazy(() => import('../pages/shared/GeneralPage'))

function RouteLoader() { return <Box sx={{ minHeight: 300, display: 'grid', placeItems: 'center' }}><CircularProgress size={28} /></Box> }
export function AppRouter() { return <BrowserRouter><Suspense fallback={<RouteLoader/>}><Routes><Route element={<AppLayout/>}>
  <Route index element={<Navigate to="/activities/dashboard" replace/>}/><Route path="activities" element={<Navigate to="/activities/dashboard" replace/>}/>
  <Route path="activities/dashboard" element={<ActivitiesDashboard/>}/><Route path="activities/all" element={<ActivitiesListPage/>}/><Route path="activities/create" element={<CreateActivity/>}/><Route path="activities/:id/edit" element={<CreateActivity/>}/>
  <Route path=":module/:id/edit" element={<ModuleRoutePage/>}/><Route path=":module/:view" element={<ModuleRoutePage/>}/>
  <Route path="dashboard" element={<GeneralPage/>}/><Route path="leads" element={<GeneralPage/>}/><Route path="contacts" element={<GeneralPage/>}/><Route path="customers" element={<GeneralPage/>}/><Route path="opportunities" element={<GeneralPage/>}/><Route path="reports" element={<GeneralPage/>}/><Route path="analytics" element={<GeneralPage/>}/><Route path="ai-insights" element={<GeneralPage/>}/><Route path="admin/:view" element={<GeneralPage/>}/>
  <Route path="*" element={<Navigate to="/activities/dashboard" replace/>}/>
</Route></Routes></Suspense></BrowserRouter> }
