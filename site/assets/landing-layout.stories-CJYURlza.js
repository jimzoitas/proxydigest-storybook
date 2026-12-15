import{j as t}from"./iframe-CUHLA5n3.js";import{L as h}from"./landing-layout-DVG_DC7n.js";import{B as l}from"./button-C24ETJAD.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-BwbO1JNn.js";import"./tooltip-B19eIRym.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DKVYU3eR.js";import"./ReactStore-C-0XVJ5A.js";import"./index-B-bGIMrX.js";import"./index-DPIPaQ4b.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CJH9feQU.js";import"./useIsoLayoutEffect-BO2ESdjM.js";import"./useRenderElement-BE7jofem.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-4VCqnoc_.js";import"./with-selector-CDjEsok9.js";import"./FloatingRootStore-CCYtIsYD.js";import"./useOpenChangeComplete-N5270bBx.js";import"./useAnimationFrame-BLcQDv82.js";import"./useOnMount-CY5FIaQ3.js";import"./useTimeout-DhqKD_6C.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Di8tVzIZ.js";import"./store-BeiOrnmn.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BsIQv08l.js";import"./useBaseUiId-D5Z4rB7B.js";import"./safePolygon-8k7EsOXa.js";import"./useFocus-DPIb_trR.js";import"./usePopupHandleStore-B2ZbqY8z.js";import"./FloatingPortalLite-ug-csIqe.js";import"./usePositioner-B03p3FUt.js";import"./DirectionContext-CVS1QAYF.js";import"./useRender-BqRDaO4H.js";import"./separator-fCe-n9N6.js";import"./Separator-D-PwOHa4.js";import"./indicator-DeHpJEwe.js";import"./Button-Dvhri8ME.js";import"./useButton-DXYqfqRo.js";import"./loader-circle-CSceuMEL.js";import"./createLucideIcon-DR1t2LB9.js";const{expect:p,fn:w,userEvent:B,within:g}=__STORYBOOK_MODULE_TEST__,y=w(),S=t.jsxs(t.Fragment,{children:[t.jsx(l,{emphasis:"primary",size:"small",onClick:y,children:"Open local example"}),t.jsx(l,{emphasis:"secondary",size:"small",disabled:!0,children:"Unavailable example"})]}),E=t.jsx(l,{emphasis:"secondary",size:"small",children:"Learn more"}),wt={title:"Design System Package/Layouts/LandingLayout",component:h,parameters:{layout:"fullscreen",controls:{include:["title","description","actions","actionSpacing","footer"]}},args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",actions:"explicit",actionSpacing:"default"},argTypes:{title:{control:"text"},description:{control:"text"},footer:{control:"text"},actionSpacing:{control:"inline-radio",options:["default","compact"]},actions:{control:"inline-radio",options:["none","explicit","learnMore"],mapping:{none:void 0,explicit:S,learnMore:E}}},decorators:[e=>t.jsx("div",{className:"pf-landing-layout-story-frame",children:t.jsx(e,{})})]},a={},n={play:async({canvasElement:e})=>{const o=g(e);await B.click(o.getByRole("button",{name:"Open local example"})),await p(y).toHaveBeenCalled(),await p(o.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},r={args:{actionSpacing:"compact"},play:async({canvasElement:e,args:o})=>{const m=g(e),x=m.getByText(o.description),d=m.getByRole("button",{name:"Open local example"});await p(d.closest("[data-action-spacing=compact]")).not.toBeNull();const u=d.getBoundingClientRect();if(u.height>0){const v=getComputedStyle(e.ownerDocument.documentElement).fontSize,f=u.top-x.getBoundingClientRect().bottom;await p(f).toBeCloseTo(2*parseFloat(v),0)}}},i={args:{actions:"learnMore",footer:"Early access"}},c={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},s={args:{actions:"explicit",footer:"Early access features are available to everyone in this workspace."},decorators:[e=>t.jsx("div",{className:"pf-landing-layout-story-narrow",children:t.jsx(e,{})})]};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};const Bt=["Playground","ExplicitActions","CompactActions","EarlyAccessPlaceholder","LongCopy","Narrow"];export{r as CompactActions,i as EarlyAccessPlaceholder,n as ExplicitActions,c as LongCopy,s as Narrow,a as Playground,Bt as __namedExportsOrder,wt as default};
