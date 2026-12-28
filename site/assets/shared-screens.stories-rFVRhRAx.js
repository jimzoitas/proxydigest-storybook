import{j as r}from"./iframe-9vHCk13H.js";import{C as s,a as c,b as d,c as p,d as m}from"./card-C2Yd06Hq.js";import{I as n}from"./icon-BNXHfzvJ.js";import{L as l}from"./leaf-CG22gZU2.js";import{C as g}from"./chevron-right-yBkpSX51.js";import{T as a}from"./text-PQ7hXSvP.js";import{D as h,a as u,b as x,d as j,e as C}from"./dialog-NJ9HFjff.js";import{B as f}from"./button-UKZhl8pt.js";import{C as D}from"./collection-layout-B2whRgIn.js";import"./preload-helper-PPVm8Dsz.js";import"./useRender-CDvbVw0Z.js";import"./useRenderElement-CEoqrs7D.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-A_HrEFZl.js";import"./tooltip-Ckny-N1A.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DXJ0kxbL.js";import"./ReactStore--AQB8Cjh.js";import"./index-CGT1Q1B9.js";import"./index-By3fwoPL.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B1ItN28o.js";import"./useIsoLayoutEffect-CQrBOO-Q.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B3ojhhau.js";import"./with-selector-BUdXvU-T.js";import"./FloatingRootStore-Dc7dV7XM.js";import"./useOpenChangeComplete-CwmywebT.js";import"./useAnimationFrame-DWeSlrue.js";import"./useOnMount-CajhSXcq.js";import"./useTimeout-DAEBCcX4.js";import"./useTransitionStatus-lrg2kPqL.js";import"./store-Cw5y7qy9.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DOs59A7I.js";import"./useBaseUiId-D55QBif9.js";import"./safePolygon-BTkWxA3y.js";import"./useFocus-D0UKeb47.js";import"./usePopupHandleStore-BmObOjAk.js";import"./FloatingPortalLite-CW617Qqm.js";import"./usePositioner-OW3Ekg1f.js";import"./DirectionContext-C9my5kYy.js";/* empty css               */import"./x-DgS6NQbI.js";import"./DialogRoot-CXGFHS44.js";import"./DialogTrigger-CAWUXSAF.js";import"./useOpenInteractionType-CxGPxqUU.js";import"./useValueChanged-CPcEdqBt.js";import"./useButton-E6VPrajO.js";import"./composite-DrRmP47D.js";import"./inertValue-Bpexw030.js";import"./loader-circle-C_AGyRu2.js";import"./sparkle-DHEkwD2l.js";import"./plus-DSWJOngO.js";import"./sparkles-BTXXl4TI.js";import"./indicator-BXfAk_Up.js";import"./Button-Dvbs-xJ0.js";import"./page-header-surface-SxMGoXaZ.js";const zr={title:"Design System Package/Shared screens",parameters:{docs:{description:{component:"Render a resource as a real link. The card owns its title, focus, optional icon tile and directional affordance. Only a clipped one-line collection description adds a focusable tooltip. Search dialogs stay within the viewport."}}}},e={render:()=>r.jsxs(s,{render:r.jsx("a",{href:"#ingredients"}),interaction:"link",children:[r.jsxs(c,{bottomInset:"compact",children:[r.jsxs("div",{className:"pf-card-story-link-heading",children:[r.jsx("span",{"data-card-link-icon":"",children:r.jsx(n,{size:"large",tone:"warning",children:r.jsx(l,{})})}),r.jsx(n,{tone:"muted","data-card-link-arrow":"",children:r.jsx(g,{})})]}),r.jsx(d,{render:r.jsx("h2",{}),size:"medium",children:"Ingredients"})]}),r.jsx(p,{children:r.jsx(m,{children:"Browse ingredients and compare their specifications."})})]})},i={render:()=>r.jsxs(r.Fragment,{children:[r.jsx(a,{variant:"status-code",render:r.jsx("h1",{}),children:"404"}),r.jsx(a,{variant:"figure",render:r.jsx("h2",{}),weight:"semibold",children:"Page not found"})]})},o={render:()=>r.jsxs(h,{children:[r.jsx(u,{render:r.jsx(f,{}),children:"Search"}),r.jsxs(x,{size:"search",closeLabel:"Close search",children:[r.jsx(j,{children:"Search"}),r.jsx(C,{children:"Find resources and projects."})]})]})},t={render:()=>r.jsx(D,{icon:"projects",title:"Projects",description:"Explore your formulation projects, recipes and shared specifications.",descriptionLines:1})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
