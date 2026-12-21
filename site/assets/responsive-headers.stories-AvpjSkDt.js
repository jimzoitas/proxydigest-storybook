import{j as e}from"./iframe-DgB6_TQn.js";import{b as h,C as x}from"./collection-layout-DbmLeBej.js";import{P as v,b as p,T as w,a as m}from"./tabber-D-cqs2KW.js";import{D as y,c as u,d as j}from"./detail-workspace-BeTco36w.js";import{B as f}from"./box-DkSphLAx.js";import{B as k}from"./book-DYaRkMr3.js";import{B as n}from"./button-BYpy7_0f.js";import{S as P}from"./sparkles-B-mqO01y.js";import{E as B}from"./ellipsis-6oZhdb8O.js";import{A as T,a as R}from"./avatar-DH3ICyDc.js";import{P as C}from"./plus-A4OfPrc0.js";import"./preload-helper-PPVm8Dsz.js";import"./page-header-surface-ET-mZOy9.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./useRender-puqXFuZz.js";import"./useRenderElement-L_-yD4f7.js";import"./icon-BLk1cj99.js";import"./text-CrBg1pKr.js";import"./tooltip-BVIk_caE.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-nxcAsF1S.js";import"./ReactStore-SLjl9BE6.js";import"./index-DK8n_Vxq.js";import"./index-Pet-nxD3.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Cw7sl8gW.js";import"./useIsoLayoutEffect-Dc0UGiSO.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CSF73IXJ.js";import"./with-selector-BNsFD6wy.js";import"./FloatingRootStore-Djryj_2k.js";import"./useOpenChangeComplete-BVDd5HP9.js";import"./useAnimationFrame-SQxk_Z1v.js";import"./useOnMount-BgM4xoak.js";import"./useTimeout-DppTVTR8.js";import"./useTransitionStatus-CLHSlF_w.js";import"./store-Er4ncidu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-3Oslc7er.js";import"./useBaseUiId-3pqkkew4.js";import"./safePolygon-fv21I3f9.js";import"./useFocus-f93FTCpx.js";import"./usePopupHandleStore-Cqg31e2n.js";import"./FloatingPortalLite-DgVVKKJJ.js";import"./usePositioner-BEY3sxSO.js";import"./DirectionContext-35IpxPxF.js";import"./tabs-rail-BY6Jf5lt.js";import"./circle-alert-nm6yAmjv.js";import"./createLucideIcon-CtGtz6aO.js";import"./triangle-alert-Dxd_4khS.js";import"./indicator-USmZh3Rc.js";import"./TabsList-Dmbrb5E-.js";import"./useControlled-TRCF0x9O.js";import"./CompositeList-D4xYTYXZ.js";import"./useCompositeListItem-C_ZjTxPm.js";import"./CompositeRoot-3UTbR4DH.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./useButton-CMZIgM82.js";import"./useCompositeItem-DEuxNx7j.js";import"./inertValue-DgcyocPg.js";import"./card-lGrVrNLP.js";import"./separator-B_vpt0TV.js";import"./Separator-M6CQoVNw.js";import"./Button-CeAO5RHw.js";import"./loader-circle-DW3M_S2k.js";import"./AvatarFallback-qt3E_pBg.js";const{expect:r,userEvent:d,within:b}=__STORYBOOK_MODULE_TEST__,Ze={title:"Design System Package/Layouts/Responsive Headers",parameters:{docs:{description:{component:"Resize the preview to compare the same controls in a panel and on a phone. Mesh headers let the title and supporting text use the space beside the actions. A group that leaves too little room for the identity moves below it, keeping its controls in reading order."}}}};function g(){return e.jsxs(e.Fragment,{children:[e.jsx(u,{headerSurface:"mesh",media:e.jsx(h,{icon:"projects"}),title:"Citrus oat concept",description:"Synthetic Experimental demo project.",actions:e.jsx(j,{access:e.jsx(n,{size:"medium",iconOnly:!0,emphasis:"ghost","aria-label":"Manage access",children:e.jsx(T,{size:"small",children:e.jsx(R,{tone:"editor",children:"DZ"})})}),more:e.jsx(n,{size:"medium",iconOnly:!0,emphasis:"ghost","aria-label":"More options",children:e.jsx(B,{})}),proxyAI:e.jsxs(n,{size:"medium",intent:"proxy-ai",children:[e.jsx(P,{}),"Proxy AI"]})})}),e.jsx(x,{icon:"concepts",title:"Concepts",description:"Defined product directions, each with its targets and feasibility",actions:e.jsxs(n,{size:"medium",children:[e.jsx(C,{}),"New concept"]})})]})}const o={render:()=>e.jsx("div",{className:"pf-responsive-headers-story",children:e.jsx(g,{})}),play:async({canvasElement:l})=>{const t=b(l);await r(t.getAllByRole("heading",{level:1})).toHaveLength(2),await r(t.getAllByRole("button").map(a=>a.getAttribute("aria-label")||a.textContent)).toEqual(["Manage access","More options","Proxy AI","New concept"])}},i={...o,render:()=>e.jsx("div",{className:"pf-responsive-headers-story","data-phone":"",children:e.jsx(g,{})})},s={globals:{viewport:{value:"mobile1",isRotated:!1}},parameters:{layout:"fullscreen"},render:()=>e.jsx(v,{size:"large",defaultValue:"workbench",children:e.jsxs(y,{header:e.jsx(u,{headerSurface:"mesh",title:"Citrus oat concept"}),navigation:e.jsxs(w,{"aria-label":"Project areas",children:[e.jsx(m,{value:"workbench",label:"Workbench",leadingIcon:e.jsx(f,{}),count:4}),e.jsx(m,{value:"knowledge",label:"Knowledge",leadingIcon:e.jsx(k,{}),count:13})]}),children:[e.jsx(p,{value:"workbench",children:"Lineage"}),e.jsx(p,{value:"knowledge",children:"Documents"})]})}),play:async({canvasElement:l})=>{const t=b(l),a=t.getByRole("tab",{name:"Workbench"}),c=t.getByRole("tab",{name:"Knowledge"});await r(a.getBoundingClientRect().top).toBe(c.getBoundingClientRect().top),await d.click(a),await d.keyboard("{ArrowRight}"),await r(c).toHaveFocus(),await r(t.getByRole("tabpanel")).toHaveTextContent("Documents")}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-responsive-headers-story">
      <HeaderExamples />
    </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByRole("heading", {
      level: 1
    })).toHaveLength(2);
    await expect(canvas.getAllByRole("button").map(button => button.getAttribute("aria-label") || button.textContent)).toEqual(["Manage access", "More options", "Proxy AI", "New concept"]);
  }
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  ...Panel,
  render: () => <div className="pf-responsive-headers-story" data-phone="">
      <HeaderExamples />
    </div>
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: "mobile1",
      isRotated: false
    }
  },
  parameters: {
    layout: "fullscreen"
  },
  render: () => <PillTabber size="large" defaultValue="workbench">
      <DetailWorkspace header={<DetailWorkspaceHeader headerSurface="mesh" title="Citrus oat concept" />} navigation={<PillTabberList aria-label="Project areas">
            <PillTabberTrigger value="workbench" label="Workbench" leadingIcon={<Box />} count={4} />
            <PillTabberTrigger value="knowledge" label="Knowledge" leadingIcon={<Book />} count={13} />
          </PillTabberList>}>
        <PillTabberContent value="workbench">Lineage</PillTabberContent>
        <PillTabberContent value="knowledge">Documents</PillTabberContent>
      </DetailWorkspace>
    </PillTabber>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole("tab", {
      name: "Workbench"
    });
    const next = canvas.getByRole("tab", {
      name: "Knowledge"
    });
    await expect(first.getBoundingClientRect().top).toBe(next.getBoundingClientRect().top);
    await userEvent.click(first);
    await userEvent.keyboard("{ArrowRight}");
    await expect(next).toHaveFocus();
    await expect(canvas.getByRole("tabpanel")).toHaveTextContent("Documents");
  }
}`,...s.parameters?.docs?.source}}};const Ge=["Panel","Phone","NarrowProjectAreas"];export{s as NarrowProjectAreas,o as Panel,i as Phone,Ge as __namedExportsOrder,Ze as default};
