import{j as t}from"./iframe-BCOvUPOl.js";import{L as h}from"./landing-layout-Cw1OWg29.js";import{B as l}from"./button-CqSuTaNK.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-Ci7kaN_x.js";import"./tooltip-CHVyvWiX.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BrtEjF58.js";import"./ReactStore-hRAimSMX.js";import"./index-HMjhDYT-.js";import"./index-Kd67dJ_k.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-D2wh1ym1.js";import"./useIsoLayoutEffect-BfeeZ0cz.js";import"./useRenderElement-D4mjL44Y.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CVN2T5VX.js";import"./with-selector-Cmy6GW9-.js";import"./FloatingRootStore-ZsRmaBrF.js";import"./useOpenChangeComplete-CuKiJsiB.js";import"./useAnimationFrame-BzniOIrg.js";import"./useOnMount-DQ-4ceYv.js";import"./useTimeout-DnLln9hq.js";import"./useTransitionStatus-CndqyST6.js";import"./store-jqR0BDrY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Dqk9hudp.js";import"./useBaseUiId-GDb0csOU.js";import"./safePolygon-x0r725IX.js";import"./useFocus-_virB6tS.js";import"./usePopupHandleStore-DApf2zSB.js";import"./FloatingPortalLite-CvZ_relB.js";import"./usePositioner-BZXEpORW.js";import"./DirectionContext-C-jqksko.js";import"./useRender-B1h87hwA.js";import"./separator-DPFy9yu_.js";import"./Separator-Bx_xCUiz.js";import"./indicator-JJVS4UL3.js";import"./Button-DIGeykCk.js";import"./useButton-ZppoeupD.js";import"./loader-circle-CkSkzR1k.js";import"./createLucideIcon-DSRp39It.js";const{expect:p,fn:w,userEvent:B,within:g}=__STORYBOOK_MODULE_TEST__,y=w(),S=t.jsxs(t.Fragment,{children:[t.jsx(l,{emphasis:"primary",size:"small",onClick:y,children:"Open local example"}),t.jsx(l,{emphasis:"secondary",size:"small",disabled:!0,children:"Unavailable example"})]}),E=t.jsx(l,{emphasis:"secondary",size:"small",children:"Learn more"}),ht={title:"Design System Package/Layouts/LandingLayout",component:h,parameters:{layout:"fullscreen",controls:{include:["title","description","actions","actionSpacing","footer"]}},args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",actions:"explicit",actionSpacing:"default"},argTypes:{title:{control:"text"},description:{control:"text"},footer:{control:"text"},actionSpacing:{control:"inline-radio",options:["default","compact"]},actions:{control:"inline-radio",options:["none","explicit","learnMore"],mapping:{none:void 0,explicit:S,learnMore:E}}},decorators:[e=>t.jsx("div",{className:"pf-landing-layout-story-frame",children:t.jsx(e,{})})]},a={},n={play:async({canvasElement:e})=>{const o=g(e);await B.click(o.getByRole("button",{name:"Open local example"})),await p(y).toHaveBeenCalled(),await p(o.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},r={args:{actionSpacing:"compact"},play:async({canvasElement:e,args:o})=>{const m=g(e),x=m.getByText(o.description),d=m.getByRole("button",{name:"Open local example"});await p(d.closest("[data-action-spacing=compact]")).not.toBeNull();const u=d.getBoundingClientRect();if(u.height>0){const v=getComputedStyle(e.ownerDocument.documentElement).fontSize,f=u.top-x.getBoundingClientRect().bottom;await p(f).toBeCloseTo(2*parseFloat(v),0)}}},i={args:{actions:"learnMore",footer:"Early access"}},c={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},s={args:{actions:"explicit",footer:"Early access features are available to everyone in this workspace."},decorators:[e=>t.jsx("div",{className:"pf-landing-layout-story-narrow",children:t.jsx(e,{})})]};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
