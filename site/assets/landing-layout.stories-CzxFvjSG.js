import{j as t}from"./iframe-CNVk05ev.js";import{L as h}from"./landing-layout--9ssAObo.js";import{B as l}from"./button-B_NdX71Q.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./text-DNeB6Tt-.js";import"./tooltip-BN3vYoUp.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-D88fnPqN.js";import"./ReactStore-JaBLiq9S.js";import"./index-asGjuM_1.js";import"./index-BrbJGfxj.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DCvkCt1e.js";import"./useIsoLayoutEffect-DncXQ2c0.js";import"./useRenderElement-C3oiV3Lt.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CFjLpPjq.js";import"./with-selector-DUF-7SYK.js";import"./FloatingRootStore-DvfUgXI-.js";import"./useOpenChangeComplete-Dxh-pxEK.js";import"./useAnimationFrame-DYt4eGUt.js";import"./useOnMount-08PxQn4d.js";import"./useTimeout-BcjLjXEA.js";import"./useTransitionStatus-B-Br6Ix3.js";import"./store-DcJn2wu0.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DCQrAozy.js";import"./useBaseUiId-BdZS57dr.js";import"./safePolygon-C1UqxPfU.js";import"./useFocus-DiHNwWBW.js";import"./usePopupHandleStore-BXMap63F.js";import"./FloatingPortalLite-DQ7YOJqW.js";import"./usePositioner-BowM8dF1.js";import"./DirectionContext-Chvrk3Jq.js";import"./useRender-xI2v_R8i.js";import"./separator-ChwmN381.js";import"./Separator-vsNmDbfJ.js";import"./loader-circle-BFAtghjj.js";import"./createLucideIcon-CymEKIZ2.js";import"./sparkle-bcJYWExz.js";import"./plus-CKokHwo8.js";import"./sparkles-CNhjcDoN.js";import"./indicator-D44-1H8L.js";import"./Button-CPlIArzV.js";import"./useButton-RLglVp_8.js";const{expect:p,fn:w,userEvent:B,within:g}=__STORYBOOK_MODULE_TEST__,y=w(),S=t.jsxs(t.Fragment,{children:[t.jsx(l,{emphasis:"primary",size:"small",onClick:y,children:"Open local example"}),t.jsx(l,{emphasis:"secondary",size:"small",disabled:!0,children:"Unavailable example"})]}),E=t.jsx(l,{emphasis:"secondary",size:"small",children:"Learn more"}),St={title:"Design System Package/Layouts/LandingLayout",component:h,parameters:{layout:"fullscreen",controls:{include:["title","description","actions","actionSpacing","footer"]}},args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",actions:"explicit",actionSpacing:"default"},argTypes:{title:{control:"text"},description:{control:"text"},footer:{control:"text"},actionSpacing:{control:"inline-radio",options:["default","compact"]},actions:{control:"inline-radio",options:["none","explicit","learnMore"],mapping:{none:void 0,explicit:S,learnMore:E}}},decorators:[e=>t.jsx("div",{className:"pf-landing-layout-story-frame",children:t.jsx(e,{})})]},a={},n={play:async({canvasElement:e})=>{const o=g(e);await B.click(o.getByRole("button",{name:"Open local example"})),await p(y).toHaveBeenCalled(),await p(o.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},r={args:{actionSpacing:"compact"},play:async({canvasElement:e,args:o})=>{const m=g(e),x=m.getByText(o.description),d=m.getByRole("button",{name:"Open local example"});await p(d.closest("[data-action-spacing=compact]")).not.toBeNull();const u=d.getBoundingClientRect();if(u.height>0){const v=getComputedStyle(e.ownerDocument.documentElement).fontSize,f=u.top-x.getBoundingClientRect().bottom;await p(f).toBeCloseTo(2*parseFloat(v),0)}}},i={args:{actions:"learnMore",footer:"Early access"}},c={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},s={args:{actions:"explicit",footer:"Early access features are available to everyone in this workspace."},decorators:[e=>t.jsx("div",{className:"pf-landing-layout-story-narrow",children:t.jsx(e,{})})]};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};const Et=["Playground","ExplicitActions","CompactActions","EarlyAccessPlaceholder","LongCopy","Narrow"];export{r as CompactActions,i as EarlyAccessPlaceholder,n as ExplicitActions,c as LongCopy,s as Narrow,a as Playground,Et as __namedExportsOrder,St as default};
