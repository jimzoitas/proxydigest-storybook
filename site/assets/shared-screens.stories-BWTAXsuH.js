import{j as r}from"./iframe-Tsz3BOw7.js";import{C as s,a as c,b as d,c as p,d as m}from"./card-CpIFwP0y.js";import{I as n}from"./icon-BuEgEPZ2.js";import{L as l}from"./leaf-DYoQBuLQ.js";import{C as g}from"./chevron-right-BVqJdRkK.js";import{T as a}from"./text-Bxt2yHjj.js";import{D as h,g as u,a as x,c as j,h as C}from"./dialog-CkrXSJS7.js";import{B as f}from"./button-4UJoyyrD.js";import{C as D}from"./collection-layout-B6rIiceW.js";import"./preload-helper-PPVm8Dsz.js";import"./useRender-C8TUQO-L.js";import"./useRenderElement-BbCd1vm-.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-BvhwlY7g.js";import"./tooltip-BbJStlCE.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-CzF3iW_r.js";import"./ReactStore-BOty-snv.js";import"./index-C0CxQZbJ.js";import"./index-pHsHdOw1.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BfeavavP.js";import"./useIsoLayoutEffect-B_YpnRto.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DgWQ7rGG.js";import"./with-selector-BFo4V6xr.js";import"./FloatingRootStore-6nKvB2g1.js";import"./useOpenChangeComplete-DOdduOGy.js";import"./useAnimationFrame-DOdk_pzn.js";import"./useOnMount-CIIQdyk_.js";import"./useTimeout-_J6mcVv4.js";import"./useTransitionStatus-GdEYdZ1o.js";import"./store-sIn0nS2x.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CndMdOGW.js";import"./useBaseUiId-Cxw_7qiq.js";import"./safePolygon-DOjp4XDK.js";import"./useFocus-BtdqCX_g.js";import"./usePopupHandleStore-D13P7YC6.js";import"./FloatingPortalLite-CUFxe9Az.js";import"./usePositioner-Dv2uR0fQ.js";import"./DirectionContext-BwTMCTbf.js";/* empty css               */import"./x-BGMZNJZe.js";import"./DialogRoot-QTVr72pQ.js";import"./DialogTrigger-CAnD1m_u.js";import"./useOpenInteractionType-DyEBLcCA.js";import"./useValueChanged-GyeQSsL6.js";import"./useButton-8UQxj3_f.js";import"./composite-DrRmP47D.js";import"./inertValue-C89UoxsQ.js";import"./indicator-8VVTp3D4.js";import"./Button-B3M1EVkx.js";import"./loader-circle-CjlqrQPg.js";import"./page-header-surface-1yDyScwm.js";const br={title:"Design System Package/Shared screens",parameters:{docs:{description:{component:"Render a resource as a real link. The card owns its title, focus, optional icon tile and directional affordance. Only a clipped one-line collection description adds a focusable tooltip. Search dialogs stay within the viewport."}}}},e={render:()=>r.jsxs(s,{render:r.jsx("a",{href:"#ingredients"}),interaction:"link",children:[r.jsxs(c,{bottomInset:"compact",children:[r.jsxs("div",{className:"pf-card-story-link-heading",children:[r.jsx("span",{"data-card-link-icon":"",children:r.jsx(n,{size:"large",tone:"warning",children:r.jsx(l,{})})}),r.jsx(n,{tone:"muted","data-card-link-arrow":"",children:r.jsx(g,{})})]}),r.jsx(d,{render:r.jsx("h2",{}),size:"medium",children:"Ingredients"})]}),r.jsx(p,{children:r.jsx(m,{children:"Browse ingredients and compare their specifications."})})]})},i={render:()=>r.jsxs(r.Fragment,{children:[r.jsx(a,{variant:"status-code",render:r.jsx("h1",{}),children:"404"}),r.jsx(a,{variant:"figure",render:r.jsx("h2",{}),weight:"semibold",children:"Page not found"})]})},o={render:()=>r.jsxs(h,{children:[r.jsx(u,{render:r.jsx(f,{}),children:"Search"}),r.jsxs(x,{size:"search",closeLabel:"Close search",children:[r.jsx(j,{children:"Search"}),r.jsx(C,{children:"Find resources and projects."})]})]})},t={render:()=>r.jsx(D,{icon:"projects",title:"Projects",description:"Explore your formulation projects, recipes and shared specifications.",descriptionLines:1})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source}}};const yr=["Resource","StatusCode","Search","SingleLineDescription"];export{e as Resource,o as Search,t as SingleLineDescription,i as StatusCode,yr as __namedExportsOrder,br as default};
