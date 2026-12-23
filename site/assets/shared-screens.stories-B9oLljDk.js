import{j as r}from"./iframe--lUCpGgJ.js";import{C as s,a as c,b as d,c as p,d as m}from"./card-BI7h-Gtw.js";import{I as n}from"./icon-tE66oBt1.js";import{L as l}from"./leaf-Df1rIdl8.js";import{C as g}from"./chevron-right-DLJ3B69h.js";import{T as a}from"./text-fLwW8jUf.js";import{D as h,a as u,b as x,d as j,e as C}from"./dialog-dPr68KVt.js";import{B as f}from"./button-BOyeWldh.js";import{C as D}from"./collection-layout-st9FhINR.js";import"./preload-helper-PPVm8Dsz.js";import"./useRender-aRmiq9Wg.js";import"./useRenderElement-p3KQMu65.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-C5mvLbmv.js";import"./tooltip-CxRvTl3t.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DSWoVgs1.js";import"./ReactStore-D7AccLJt.js";import"./index-DF6pDMWZ.js";import"./index-yd6ni-bC.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DcNCdtyY.js";import"./useIsoLayoutEffect-bOg3ttA8.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BtBE2jrx.js";import"./with-selector-DACimwEk.js";import"./FloatingRootStore-LyiEKf0l.js";import"./useOpenChangeComplete-BwGWjLw_.js";import"./useAnimationFrame-DJlJwFVj.js";import"./useOnMount-CKiozzbL.js";import"./useTimeout-BnJoqPgA.js";import"./useTransitionStatus-DUmdn6aK.js";import"./store-DdxhJapr.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BSBUC7yl.js";import"./useBaseUiId-CmvV9zgr.js";import"./safePolygon-DoXoHDdo.js";import"./useFocus-CshBwE5w.js";import"./usePopupHandleStore-B0W7BehM.js";import"./FloatingPortalLite-D-UzxCMj.js";import"./usePositioner-AN-MOvSR.js";import"./DirectionContext-CKSJ0XQW.js";/* empty css               */import"./x-B_IGVZT9.js";import"./DialogRoot-tFnms6QZ.js";import"./DialogTrigger-CQBZrf8p.js";import"./useOpenInteractionType-C7ga23Y7.js";import"./useValueChanged-B9-UOONt.js";import"./useButton-CLntik08.js";import"./composite-DrRmP47D.js";import"./inertValue-TlfOUCXb.js";import"./loader-circle-D4CmQA_B.js";import"./sparkle-DzfceqWB.js";import"./plus-B-3lRGnl.js";import"./sparkles-C6GMV3H6.js";import"./indicator-DqV4-16O.js";import"./Button-V4mRU_4t.js";import"./page-header-surface-BKGxsr1q.js";const zr={title:"Design System Package/Shared screens",parameters:{docs:{description:{component:"Render a resource as a real link. The card owns its title, focus, optional icon tile and directional affordance. Only a clipped one-line collection description adds a focusable tooltip. Search dialogs stay within the viewport."}}}},e={render:()=>r.jsxs(s,{render:r.jsx("a",{href:"#ingredients"}),interaction:"link",children:[r.jsxs(c,{bottomInset:"compact",children:[r.jsxs("div",{className:"pf-card-story-link-heading",children:[r.jsx("span",{"data-card-link-icon":"",children:r.jsx(n,{size:"large",tone:"warning",children:r.jsx(l,{})})}),r.jsx(n,{tone:"muted","data-card-link-arrow":"",children:r.jsx(g,{})})]}),r.jsx(d,{render:r.jsx("h2",{}),size:"medium",children:"Ingredients"})]}),r.jsx(p,{children:r.jsx(m,{children:"Browse ingredients and compare their specifications."})})]})},i={render:()=>r.jsxs(r.Fragment,{children:[r.jsx(a,{variant:"status-code",render:r.jsx("h1",{}),children:"404"}),r.jsx(a,{variant:"figure",render:r.jsx("h2",{}),weight:"semibold",children:"Page not found"})]})},o={render:()=>r.jsxs(h,{children:[r.jsx(u,{render:r.jsx(f,{}),children:"Search"}),r.jsxs(x,{size:"search",closeLabel:"Close search",children:[r.jsx(j,{children:"Search"}),r.jsx(C,{children:"Find resources and projects."})]})]})},t={render:()=>r.jsx(D,{icon:"projects",title:"Projects",description:"Explore your formulation projects, recipes and shared specifications.",descriptionLines:1})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
