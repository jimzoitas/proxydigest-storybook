import{j as t}from"./iframe-QUvk1J-y.js";import{L as h}from"./landing-layout-Bj1rKauN.js";import{B as l}from"./button-BJQl0frG.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-ByzwdQC3.js";import"./tooltip-DlGNQnjh.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DmVhlNMV.js";import"./ReactStore-CpaCtWyb.js";import"./index-CxYDJD0a.js";import"./index-CQYJ0UXn.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BxgCihJN.js";import"./useIsoLayoutEffect-CZsRifZk.js";import"./useRenderElement-CRX8oxAU.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-ClqUzC0d.js";import"./with-selector-BYaYN9q0.js";import"./FloatingRootStore-kYGUzRHl.js";import"./useOpenChangeComplete-B3rr1_PZ.js";import"./useAnimationFrame-B9Z1ifI0.js";import"./useOnMount-CFgvkH7l.js";import"./useTimeout-BPPeNrDf.js";import"./useTransitionStatus-Ct5Q0H2F.js";import"./store-C5JzEmyp.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Cihm1ZR2.js";import"./useBaseUiId-CM5o64cH.js";import"./safePolygon-twb1Jcu-.js";import"./useFocus-CN0xr-U6.js";import"./usePopupHandleStore-Dc2hHNNo.js";import"./FloatingPortalLite-CueuB1NV.js";import"./usePositioner-bxa2JPuY.js";import"./DirectionContext-aL7iqEds.js";import"./useRender-DyIZ7xFJ.js";import"./separator-Cy7R7XjN.js";import"./Separator-mB0yP_-1.js";import"./indicator-Dr_b_KN6.js";import"./Button-D4qPD4l8.js";import"./useButton-CClzPK5S.js";import"./loader-circle-OBjavmMF.js";import"./createLucideIcon-Bk1c8ymN.js";const{expect:p,fn:w,userEvent:B,within:g}=__STORYBOOK_MODULE_TEST__,y=w(),S=t.jsxs(t.Fragment,{children:[t.jsx(l,{emphasis:"primary",size:"small",onClick:y,children:"Open local example"}),t.jsx(l,{emphasis:"secondary",size:"small",disabled:!0,children:"Unavailable example"})]}),E=t.jsx(l,{emphasis:"secondary",size:"small",children:"Learn more"}),ht={title:"Design System Package/Layouts/LandingLayout",component:h,parameters:{layout:"fullscreen",controls:{include:["title","description","actions","actionSpacing","footer"]}},args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",actions:"explicit",actionSpacing:"default"},argTypes:{title:{control:"text"},description:{control:"text"},footer:{control:"text"},actionSpacing:{control:"inline-radio",options:["default","compact"]},actions:{control:"inline-radio",options:["none","explicit","learnMore"],mapping:{none:void 0,explicit:S,learnMore:E}}},decorators:[e=>t.jsx("div",{className:"pf-landing-layout-story-frame",children:t.jsx(e,{})})]},a={},n={play:async({canvasElement:e})=>{const o=g(e);await B.click(o.getByRole("button",{name:"Open local example"})),await p(y).toHaveBeenCalled(),await p(o.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},r={args:{actionSpacing:"compact"},play:async({canvasElement:e,args:o})=>{const m=g(e),x=m.getByText(o.description),d=m.getByRole("button",{name:"Open local example"});await p(d.closest("[data-action-spacing=compact]")).not.toBeNull();const u=d.getBoundingClientRect();if(u.height>0){const v=getComputedStyle(e.ownerDocument.documentElement).fontSize,f=u.top-x.getBoundingClientRect().bottom;await p(f).toBeCloseTo(2*parseFloat(v),0)}}},i={args:{actions:"learnMore",footer:"Early access"}},c={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},s={args:{actions:"explicit",footer:"Early access features are available to everyone in this workspace."},decorators:[e=>t.jsx("div",{className:"pf-landing-layout-story-narrow",children:t.jsx(e,{})})]};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Open local example"
    }));
    await expect(onOpen).toHaveBeenCalled();
    await expect(canvas.getByRole("button", {
      name: "Unavailable example"
    })).toBeDisabled();
  }
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    actionSpacing: "compact"
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const description = canvas.getByText(args.description);
    const action = canvas.getByRole("button", {
      name: "Open local example"
    });
    await expect(action.closest("[data-action-spacing=compact]")).not.toBeNull();
    const actionRect = action.getBoundingClientRect();
    if (actionRect.height > 0) {
      const rootFontSize = getComputedStyle(canvasElement.ownerDocument.documentElement).fontSize;
      const gap = actionRect.top - description.getBoundingClientRect().bottom;
      await expect(gap).toBeCloseTo(2 * parseFloat(rootFontSize), 0);
    }
  }
}`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    actions: "learnMore",
    footer: "Early access"
  }
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Develop and compare a complete collection of product concepts",
    description: "This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."
  }
}`,...c.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    actions: "explicit",
    footer: "Early access features are available to everyone in this workspace."
  },
  decorators: [Story => <div className="pf-landing-layout-story-narrow">
        <Story />
      </div>]
}`,...s.parameters?.docs?.source}}};const wt=["Playground","ExplicitActions","CompactActions","EarlyAccessPlaceholder","LongCopy","Narrow"];export{r as CompactActions,i as EarlyAccessPlaceholder,n as ExplicitActions,c as LongCopy,s as Narrow,a as Playground,wt as __namedExportsOrder,ht as default};
