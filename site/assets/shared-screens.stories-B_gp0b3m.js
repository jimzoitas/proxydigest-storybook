import{j as r}from"./iframe-C9kyDLak.js";import{C as s,a as c,b as d,c as p,d as m}from"./card-C0DWHAct.js";import{I as n}from"./icon-CedqC5X4.js";import{L as l}from"./leaf-B5n0-2yH.js";import{C as g}from"./chevron-right-Df1xjLRg.js";import{T as a}from"./text-CfSya9Ly.js";import{D as h,a as u,b as x,d as j,e as C}from"./dialog-L8gF4YkJ.js";import{B as f}from"./button-Dlpos9oy.js";import{C as D}from"./collection-layout-XHfGZuUy.js";import"./preload-helper-PPVm8Dsz.js";import"./useRender-CmXNS3QQ.js";import"./useRenderElement-BV_AmwIZ.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-BILgxSsM.js";import"./tooltip-Cott1CeS.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BLACu6P5.js";import"./ReactStore-CelJSSQw.js";import"./index-DocPYfrI.js";import"./index-BJjGHOi-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-wLgSaeYG.js";import"./useIsoLayoutEffect-BRJ0hqLr.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-IuvzVBar.js";import"./with-selector--gA9x6SI.js";import"./FloatingRootStore-Dpaq3YOZ.js";import"./useOpenChangeComplete-BQMJpK2g.js";import"./useAnimationFrame-F7KqrRKg.js";import"./useOnMount-C6c1ulyM.js";import"./useTimeout-UlYdhenw.js";import"./useTransitionStatus-cpNJ4szW.js";import"./store-B0yV-_UQ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Boe7ZaRZ.js";import"./useBaseUiId-8DMnT8Xl.js";import"./safePolygon-BM8XI0bK.js";import"./useFocus-5Jw0WjqY.js";import"./usePopupHandleStore-BGYINiFi.js";import"./FloatingPortalLite-BYNWCx72.js";import"./usePositioner-DjPWyEAe.js";import"./DirectionContext-DpBnrGfh.js";/* empty css               */import"./x-BliQdbMT.js";import"./DialogRoot-Bw3v8L6V.js";import"./DialogTrigger-HESIleOa.js";import"./useOpenInteractionType-1l4PYFNY.js";import"./useValueChanged-SpsJ_4E-.js";import"./useButton-CxKxErws.js";import"./composite-DrRmP47D.js";import"./inertValue-DU7XpTPs.js";import"./loader-circle-ujIf63bL.js";import"./sparkle-BjUHW4nq.js";import"./plus-C1qyVaJp.js";import"./sparkles-Dx3Cp8Lm.js";import"./indicator-CPKlgGHk.js";import"./Button-Cm3vApSL.js";import"./page-header-surface-D4RYACtm.js";const zr={title:"Design System Package/Shared screens",parameters:{docs:{description:{component:"Render a resource as a real link. The card owns its title, focus, optional icon tile and directional affordance. Only a clipped one-line collection description adds a focusable tooltip. Search dialogs stay within the viewport."}}}},e={render:()=>r.jsxs(s,{render:r.jsx("a",{href:"#ingredients"}),interaction:"link",children:[r.jsxs(c,{bottomInset:"compact",children:[r.jsxs("div",{className:"pf-card-story-link-heading",children:[r.jsx("span",{"data-card-link-icon":"",children:r.jsx(n,{size:"large",tone:"warning",children:r.jsx(l,{})})}),r.jsx(n,{tone:"muted","data-card-link-arrow":"",children:r.jsx(g,{})})]}),r.jsx(d,{render:r.jsx("h2",{}),size:"medium",children:"Ingredients"})]}),r.jsx(p,{children:r.jsx(m,{children:"Browse ingredients and compare their specifications."})})]})},i={render:()=>r.jsxs(r.Fragment,{children:[r.jsx(a,{variant:"status-code",render:r.jsx("h1",{}),children:"404"}),r.jsx(a,{variant:"figure",render:r.jsx("h2",{}),weight:"semibold",children:"Page not found"})]})},o={render:()=>r.jsxs(h,{children:[r.jsx(u,{render:r.jsx(f,{}),children:"Search"}),r.jsxs(x,{size:"search",closeLabel:"Close search",children:[r.jsx(j,{children:"Search"}),r.jsx(C,{children:"Find resources and projects."})]})]})},t={render:()=>r.jsx(D,{icon:"projects",title:"Projects",description:"Explore your formulation projects, recipes and shared specifications.",descriptionLines:1})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
