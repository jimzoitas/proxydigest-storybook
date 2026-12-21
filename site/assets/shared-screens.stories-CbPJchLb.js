import{j as r}from"./iframe-L_L2jDLU.js";import{C as s,a as c,b as d,c as p,d as m}from"./card-DGW7lNOk.js";import{I as n}from"./icon-CR01QRV7.js";import{L as l}from"./leaf-C4s1zQYY.js";import{C as g}from"./chevron-right-DMwHlC8a.js";import{T as a}from"./text-CaGiZwyM.js";import{D as h,a as u,b as x,d as j,e as C}from"./dialog-CYRsCoci.js";import{B as f}from"./button-BpK4Q8pD.js";import{C as D}from"./collection-layout-Cd-7VCxy.js";import"./preload-helper-PPVm8Dsz.js";import"./useRender-BQnDswR6.js";import"./useRenderElement-DJTwnJG3.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-MQepE6jg.js";import"./tooltip-DFd6cLeG.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-4S1DLq09.js";import"./ReactStore-ClU2J9MC.js";import"./index-CkpXmN27.js";import"./index-D8isEvQF.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BFabCsQ4.js";import"./useIsoLayoutEffect-DudL6L7p.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-V3gwwIIl.js";import"./with-selector-DT8BpbQ9.js";import"./FloatingRootStore-D7d9KgFx.js";import"./useOpenChangeComplete-ClKrWuQK.js";import"./useAnimationFrame-CDKjiY5B.js";import"./useOnMount-C93hZwRJ.js";import"./useTimeout-CTK5VUh6.js";import"./useTransitionStatus-BXD3_2Qy.js";import"./store-BsRTqaQg.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Bsdll4pw.js";import"./useBaseUiId-CqgZ9cq7.js";import"./safePolygon-BcJYc9AJ.js";import"./useFocus-Dl_CV-TL.js";import"./usePopupHandleStore-BSjdl8b6.js";import"./FloatingPortalLite-CX3dkGp2.js";import"./usePositioner-Dccozv9n.js";import"./DirectionContext-DhMZjkDG.js";/* empty css               */import"./x-BJgO5GTf.js";import"./DialogRoot-DWACAaSt.js";import"./DialogTrigger-C1R8sQDg.js";import"./useOpenInteractionType-D7oSuBMe.js";import"./useValueChanged-Crn8AXog.js";import"./useButton-DY9ayhLi.js";import"./composite-DrRmP47D.js";import"./inertValue-xg_hMeF3.js";import"./indicator-Cw3jE4Yl.js";import"./Button-Gvq67TsJ.js";import"./loader-circle-Dffg4QeG.js";import"./page-header-surface-C1RQbUYu.js";const Lr={title:"Design System Package/Shared screens",parameters:{docs:{description:{component:"Render a resource as a real link. The card owns its title, focus, optional icon tile and directional affordance. Only a clipped one-line collection description adds a focusable tooltip. Search dialogs stay within the viewport."}}}},e={render:()=>r.jsxs(s,{render:r.jsx("a",{href:"#ingredients"}),interaction:"link",children:[r.jsxs(c,{bottomInset:"compact",children:[r.jsxs("div",{className:"pf-card-story-link-heading",children:[r.jsx("span",{"data-card-link-icon":"",children:r.jsx(n,{size:"large",tone:"warning",children:r.jsx(l,{})})}),r.jsx(n,{tone:"muted","data-card-link-arrow":"",children:r.jsx(g,{})})]}),r.jsx(d,{render:r.jsx("h2",{}),size:"medium",children:"Ingredients"})]}),r.jsx(p,{children:r.jsx(m,{children:"Browse ingredients and compare their specifications."})})]})},i={render:()=>r.jsxs(r.Fragment,{children:[r.jsx(a,{variant:"status-code",render:r.jsx("h1",{}),children:"404"}),r.jsx(a,{variant:"figure",render:r.jsx("h2",{}),weight:"semibold",children:"Page not found"})]})},o={render:()=>r.jsxs(h,{children:[r.jsx(u,{render:r.jsx(f,{}),children:"Search"}),r.jsxs(x,{size:"search",closeLabel:"Close search",children:[r.jsx(j,{children:"Search"}),r.jsx(C,{children:"Find resources and projects."})]})]})},t={render:()=>r.jsx(D,{icon:"projects",title:"Projects",description:"Explore your formulation projects, recipes and shared specifications.",descriptionLines:1})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
