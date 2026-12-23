import{j as r}from"./iframe-jAnSH5Tf.js";import{C as s,a as c,b as d,c as p,d as m}from"./card-DzERbwOA.js";import{I as n}from"./icon-GHYuI6Ks.js";import{L as l}from"./leaf-Dqv09gk4.js";import{C as g}from"./chevron-right-BVvJdZOs.js";import{T as a}from"./text-lrKgaEzz.js";import{D as h,a as u,b as x,d as j,e as C}from"./dialog-BDQ7HmLy.js";import{B as f}from"./button-CMR99f-2.js";import{C as D}from"./collection-layout-BzvCJ_zm.js";import"./preload-helper-PPVm8Dsz.js";import"./useRender-CqsDVz2V.js";import"./useRenderElement-C_ZqbgEi.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-CJq1-JxC.js";import"./tooltip-EXJ4KwX1.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-CwODjWWy.js";import"./ReactStore-DustbCZU.js";import"./index-DFHsCDem.js";import"./index-pMdUYN2d.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CvzF1FHO.js";import"./useIsoLayoutEffect-BVITKmmJ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BzxFM3co.js";import"./with-selector--a_eMcZJ.js";import"./FloatingRootStore-DSW6EyrE.js";import"./useOpenChangeComplete-Cm9eEDbO.js";import"./useAnimationFrame-Bh7rBz5_.js";import"./useOnMount-CaB9gnqT.js";import"./useTimeout-DVg2hEoH.js";import"./useTransitionStatus-DT9pWVUa.js";import"./store-BVcPV4cH.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CcYcPtl7.js";import"./useBaseUiId-DYYp32w2.js";import"./safePolygon-Dy1I0ZPv.js";import"./useFocus-DZ0-eU7q.js";import"./usePopupHandleStore-BBsnSqf6.js";import"./FloatingPortalLite-DF3YPkwh.js";import"./usePositioner-BhgEs9Ja.js";import"./DirectionContext-BEZZvgrA.js";/* empty css               */import"./x-BhdnvFCB.js";import"./DialogRoot-YYU5NKe_.js";import"./DialogTrigger-BoKz-Xza.js";import"./useOpenInteractionType-DmKt18za.js";import"./useValueChanged-BYPq1spK.js";import"./useButton-Dtjz8CUJ.js";import"./composite-DrRmP47D.js";import"./inertValue-GhasL7wX.js";import"./loader-circle-6XmhMPw4.js";import"./sparkle-KVzYPhxT.js";import"./plus-CMsc90Db.js";import"./sparkles-BwXV7gSR.js";import"./indicator-CgfSfDIM.js";import"./Button-KLXCKG0O.js";import"./page-header-surface-yIY3xRX8.js";const zr={title:"Design System Package/Shared screens",parameters:{docs:{description:{component:"Render a resource as a real link. The card owns its title, focus, optional icon tile and directional affordance. Only a clipped one-line collection description adds a focusable tooltip. Search dialogs stay within the viewport."}}}},e={render:()=>r.jsxs(s,{render:r.jsx("a",{href:"#ingredients"}),interaction:"link",children:[r.jsxs(c,{bottomInset:"compact",children:[r.jsxs("div",{className:"pf-card-story-link-heading",children:[r.jsx("span",{"data-card-link-icon":"",children:r.jsx(n,{size:"large",tone:"warning",children:r.jsx(l,{})})}),r.jsx(n,{tone:"muted","data-card-link-arrow":"",children:r.jsx(g,{})})]}),r.jsx(d,{render:r.jsx("h2",{}),size:"medium",children:"Ingredients"})]}),r.jsx(p,{children:r.jsx(m,{children:"Browse ingredients and compare their specifications."})})]})},i={render:()=>r.jsxs(r.Fragment,{children:[r.jsx(a,{variant:"status-code",render:r.jsx("h1",{}),children:"404"}),r.jsx(a,{variant:"figure",render:r.jsx("h2",{}),weight:"semibold",children:"Page not found"})]})},o={render:()=>r.jsxs(h,{children:[r.jsx(u,{render:r.jsx(f,{}),children:"Search"}),r.jsxs(x,{size:"search",closeLabel:"Close search",children:[r.jsx(j,{children:"Search"}),r.jsx(C,{children:"Find resources and projects."})]})]})},t={render:()=>r.jsx(D,{icon:"projects",title:"Projects",description:"Explore your formulation projects, recipes and shared specifications.",descriptionLines:1})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: () => <Card render={<a href="#ingredients" />} interaction="link">
      <CardHeader bottomInset="compact">
        <div className="pf-card-story-link-heading">
          <span data-card-link-icon="">
            <Icon size="large" tone="warning">
              <Leaf />
            </Icon>
          </span>
          <Icon tone="muted" data-card-link-arrow="">
            <ChevronRight />
          </Icon>
        </div>
        <CardTitle render={<h2 />} size="medium">
          Ingredients
        </CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription>
          Browse ingredients and compare their specifications.
        </CardDescription>
      </CardContent>
    </Card>
}`,...e.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <>
      <Text variant="status-code" render={<h1 />}>
        404
      </Text>
      <Text variant="figure" render={<h2 />} weight="semibold">
        Page not found
      </Text>
    </>
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <Dialog>
      <DialogTrigger render={<Button />}>Search</DialogTrigger>
      <DialogContent size="search" closeLabel="Close search">
        <DialogTitle>Search</DialogTitle>
        <DialogDescription>Find resources and projects.</DialogDescription>
      </DialogContent>
    </Dialog>
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <CollectionPageHeader icon="projects" title="Projects" description="Explore your formulation projects, recipes and shared specifications." descriptionLines={1} />
}`,...t.parameters?.docs?.source}}};const Rr=["Resource","StatusCode","Search","SingleLineDescription"];export{e as Resource,o as Search,t as SingleLineDescription,i as StatusCode,Rr as __namedExportsOrder,zr as default};
