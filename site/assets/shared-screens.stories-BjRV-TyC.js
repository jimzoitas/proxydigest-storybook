import{j as r}from"./iframe-K1R4CZVx.js";import{C as s,a as c,b as d,c as p,d as m}from"./card-BP2aoP49.js";import{I as n}from"./icon-BDyhv6I4.js";import{L as l}from"./leaf-C_OdqvtK.js";import{C as g}from"./chevron-right-hrGR5hwk.js";import{T as a}from"./text-CxvYGJwF.js";import{D as h,a as u,b as x,d as j,e as C}from"./dialog-5UQZol6P.js";import{B as f}from"./button-Ch3YhtWe.js";import{C as D}from"./collection-layout-C6HcUmb-.js";import"./preload-helper-PPVm8Dsz.js";import"./useRender-D6xiNMxE.js";import"./useRenderElement-BopUc8DD.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-DRdgpoQP.js";import"./tooltip-Bp09pMrS.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BkWTmBDB.js";import"./ReactStore-s7IYDL4T.js";import"./index-CT-DsFpN.js";import"./index-BoTPHO1j.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-D8LWbB_E.js";import"./useIsoLayoutEffect-Ui0tavza.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B1o38HnF.js";import"./with-selector-DoKHu1VW.js";import"./FloatingRootStore-BO5FXFvi.js";import"./useOpenChangeComplete-C4KXyQrK.js";import"./useAnimationFrame-D2IQmd1c.js";import"./useOnMount-BUqiGc4H.js";import"./useTimeout-BP4C7i29.js";import"./useTransitionStatus-DRYyZ2Ur.js";import"./store-DmcBanQr.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Dxr83XH1.js";import"./useBaseUiId-D75qQ82V.js";import"./safePolygon-BskZebMG.js";import"./useFocus-kfjoOp4B.js";import"./usePopupHandleStore-BwcIJwNQ.js";import"./FloatingPortalLite-CnjvBG62.js";import"./usePositioner-CzVWhKvX.js";import"./DirectionContext-DqzhWl7E.js";/* empty css               */import"./x-zBVZhFMx.js";import"./DialogRoot-BwtUAwze.js";import"./DialogTrigger-Cw-KvERa.js";import"./useOpenInteractionType-B0GAi7Zl.js";import"./useValueChanged-BcrdzY64.js";import"./useButton-BPGCWeRx.js";import"./composite-DrRmP47D.js";import"./inertValue-3rF6Ztgn.js";import"./loader-circle-S_WldxT7.js";import"./sparkle-CfTX2R0T.js";import"./plus-B_eMTu8w.js";import"./sparkles-BCRP0k4V.js";import"./indicator-C0zDjy0c.js";import"./Button-C7d2TF4Z.js";import"./page-header-surface-DycjluRg.js";const zr={title:"Design System Package/Shared screens",parameters:{docs:{description:{component:"Render a resource as a real link. The card owns its title, focus, optional icon tile and directional affordance. Only a clipped one-line collection description adds a focusable tooltip. Search dialogs stay within the viewport."}}}},e={render:()=>r.jsxs(s,{render:r.jsx("a",{href:"#ingredients"}),interaction:"link",children:[r.jsxs(c,{bottomInset:"compact",children:[r.jsxs("div",{className:"pf-card-story-link-heading",children:[r.jsx("span",{"data-card-link-icon":"",children:r.jsx(n,{size:"large",tone:"warning",children:r.jsx(l,{})})}),r.jsx(n,{tone:"muted","data-card-link-arrow":"",children:r.jsx(g,{})})]}),r.jsx(d,{render:r.jsx("h2",{}),size:"medium",children:"Ingredients"})]}),r.jsx(p,{children:r.jsx(m,{children:"Browse ingredients and compare their specifications."})})]})},i={render:()=>r.jsxs(r.Fragment,{children:[r.jsx(a,{variant:"status-code",render:r.jsx("h1",{}),children:"404"}),r.jsx(a,{variant:"figure",render:r.jsx("h2",{}),weight:"semibold",children:"Page not found"})]})},o={render:()=>r.jsxs(h,{children:[r.jsx(u,{render:r.jsx(f,{}),children:"Search"}),r.jsxs(x,{size:"search",closeLabel:"Close search",children:[r.jsx(j,{children:"Search"}),r.jsx(C,{children:"Find resources and projects."})]})]})},t={render:()=>r.jsx(D,{icon:"projects",title:"Projects",description:"Explore your formulation projects, recipes and shared specifications.",descriptionLines:1})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
