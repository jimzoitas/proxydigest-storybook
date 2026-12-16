import{L as l}from"./LandingPage-DnAqinda.js";import"./iframe-mtHtdsXJ.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Dhj9Q0P5.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DxVSX4H1.js";import"./useRender-CZhf_Pj2.js";import"./useRenderElement-CNACO8ma.js";import"./Indicator-CMLS4SFG.js";import"./cn-a2cGjBH1.js";import"./Button-Bjr-f4df.js";import"./useButton-BMxMO9DA.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-YOPPLn9D.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-35RKKsrC.js";import"./createLucideIcon-n-x7EfcM.js";import"./separator-Dj9gFZs6.js";import"./Separator-DitQFWMi.js";import"./Typography-GkdrdL0i.js";import"./tooltip-CAtaI62C.js";/* empty css                 */import"./overlay-anchored-DUNX1rP3.js";import"./numeric-defaults-Vreoz46H.js";import"./TooltipProvider-BYGhDwWG.js";import"./ReactStore-Cix9Tpzl.js";import"./index-B8_-sI8r.js";import"./index-BsFdiCrY.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BfwX6fKt.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DBQiYVwq.js";import"./with-selector-BNN59UGf.js";import"./FloatingRootStore-CHjlzIL0.js";import"./useOpenChangeComplete-C5r8E8XR.js";import"./useAnimationFrame-B2byNj0p.js";import"./useOnMount-D3QEy1OR.js";import"./useTimeout-CL5bejsV.js";import"./useTransitionStatus-qXnLxg8m.js";import"./store-D1DelQVc.js";import"./useValueAsRef-zMMU7e3a.js";import"./useBaseUiId-DFsSg9c9.js";import"./safePolygon-Dy8DuzC2.js";import"./useFocus-CPCLfQL7.js";import"./usePopupHandleStore-Douzqjkk.js";import"./FloatingPortalLite-CpuN0H3q.js";import"./usePositioner-C7LP9EJZ.js";import"./DirectionContext-C369W_R3.js";import"./as-child-button-CKFJmVMV.js";import"./overlay-events-BEEhIRml.js";/* empty css                            */import"./PopoverPopup-BdxT9SwK.js";import"./useTriggerFocusGuards-CZypFj49.js";import"./useOpenInteractionType-DKpwBdLH.js";import"./useValueChanged-BUCZfVAV.js";import"./inertValue-BwiYVyb-.js";import"./useTriggerSwitchTransition-DMjktNG-.js";import"./useAnchoredPopupScrollLock-Bfi8yvfR.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CGuRDf3D.js";import"./PreviewCardPopup-CwvhcLsm.js";import"./use-group-length-B9zd2cd9.js";import"./useTranslation-HISM1idW.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,Ct={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("button", {
      name: "Open local example"
    }));
    await expect(args.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1);
    await expect(c.getByRole("button", {
      name: "Unavailable example"
    })).toBeDisabled();
  }
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    actionButtons: undefined
  }
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Develop and compare a complete collection of product concepts",
    description: "This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."
      }
    }
  }
}`,...a.parameters?.docs?.source}}};const kt=["Playground","ExplicitActions","EarlyAccessPlaceholder","LongCopy","Anatomy"];export{a as Anatomy,o as EarlyAccessPlaceholder,e as ExplicitActions,r as LongCopy,t as Playground,kt as __namedExportsOrder,Ct as default};
