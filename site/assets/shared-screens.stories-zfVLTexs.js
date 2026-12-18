import{j as r}from"./iframe-BmFy8gx5.js";import{C as s,a as c,b as d,c as p,d as m}from"./card-BpxEX71p.js";import{I as n}from"./icon-1YapQuts.js";import{L as l}from"./leaf-BCQBNMHk.js";import{C as g}from"./chevron-right-CVHJREJj.js";import{T as a}from"./text-Cxt5YAAw.js";import{D as h,a as u,b as x,d as j,e as C}from"./dialog-DiS5OZJn.js";import{B as f}from"./button-6UN_nTRw.js";import{C as D}from"./collection-layout-DqDJObbE.js";import"./preload-helper-PPVm8Dsz.js";import"./useRender-C1RI1sQf.js";import"./useRenderElement-BRUWmUsH.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-DdAF4A4O.js";import"./tooltip-DAYlkEZj.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-CQhoald4.js";import"./ReactStore-XvlN-JED.js";import"./index-C0HSthtJ.js";import"./index-Bl0Mu4Nq.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Chyi0V44.js";import"./useIsoLayoutEffect-CMpXMOSj.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-3ar1Hagy.js";import"./with-selector-CDNp6q0B.js";import"./FloatingRootStore-H7qyCmbS.js";import"./useOpenChangeComplete-jlh0XFma.js";import"./useAnimationFrame-DJZ-Hyvf.js";import"./useOnMount-BomyEwcx.js";import"./useTimeout-CssjjJGf.js";import"./useTransitionStatus-Cy6IttdT.js";import"./store-CUd645-I.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BJ_y1Q__.js";import"./useBaseUiId-C8bLMbVc.js";import"./safePolygon-Cf6fROb1.js";import"./useFocus--awnJvLy.js";import"./usePopupHandleStore-vh2OUiQT.js";import"./FloatingPortalLite-D_5Htb0x.js";import"./usePositioner-BhJhsC1_.js";import"./DirectionContext-BZDtEjic.js";/* empty css               */import"./x-bxYnASmj.js";import"./DialogRoot-Bn1vPAFR.js";import"./DialogTrigger-CRHqnEid.js";import"./useOpenInteractionType-BWk5PnIl.js";import"./useValueChanged-BtNHf73Z.js";import"./useButton-D27Z3OPS.js";import"./composite-DrRmP47D.js";import"./inertValue-DGzx0XV9.js";import"./indicator-DaNd4zX9.js";import"./Button-BEI8A76w.js";import"./loader-circle-BM-vnDPm.js";import"./page-header-surface-s9IKs89i.js";const Lr={title:"Design System Package/Shared screens",parameters:{docs:{description:{component:"Render a resource as a real link. The card owns its title, focus, optional icon tile and directional affordance. Only a clipped one-line collection description adds a focusable tooltip. Search dialogs stay within the viewport."}}}},e={render:()=>r.jsxs(s,{render:r.jsx("a",{href:"#ingredients"}),interaction:"link",children:[r.jsxs(c,{bottomInset:"compact",children:[r.jsxs("div",{className:"pf-card-story-link-heading",children:[r.jsx("span",{"data-card-link-icon":"",children:r.jsx(n,{size:"large",tone:"warning",children:r.jsx(l,{})})}),r.jsx(n,{tone:"muted","data-card-link-arrow":"",children:r.jsx(g,{})})]}),r.jsx(d,{render:r.jsx("h2",{}),size:"medium",children:"Ingredients"})]}),r.jsx(p,{children:r.jsx(m,{children:"Browse ingredients and compare their specifications."})})]})},i={render:()=>r.jsxs(r.Fragment,{children:[r.jsx(a,{variant:"status-code",render:r.jsx("h1",{}),children:"404"}),r.jsx(a,{variant:"figure",render:r.jsx("h2",{}),weight:"semibold",children:"Page not found"})]})},o={render:()=>r.jsxs(h,{children:[r.jsx(u,{render:r.jsx(f,{}),children:"Search"}),r.jsxs(x,{size:"search",closeLabel:"Close search",children:[r.jsx(j,{children:"Search"}),r.jsx(C,{children:"Find resources and projects."})]})]})},t={render:()=>r.jsx(D,{icon:"projects",title:"Projects",description:"Explore your formulation projects, recipes and shared specifications.",descriptionLines:1})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source}}};const yr=["Resource","StatusCode","Search","SingleLineDescription"];export{e as Resource,o as Search,t as SingleLineDescription,i as StatusCode,yr as __namedExportsOrder,Lr as default};
