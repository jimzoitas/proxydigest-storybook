import{L as l}from"./LandingPage-w08KZBuL.js";import"./iframe-BCOvUPOl.js";import"./preload-helper-PPVm8Dsz.js";import"./button-6JbsZtpC.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Di6MeGLa.js";import"./useRender-B1h87hwA.js";import"./useRenderElement-D4mjL44Y.js";import"./Indicator-BAiLdsJu.js";import"./cn-a2cGjBH1.js";import"./Button-DIGeykCk.js";import"./useButton-ZppoeupD.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BfeeZ0cz.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CkSkzR1k.js";import"./createLucideIcon-DSRp39It.js";import"./separator-0jNuhP3o.js";import"./Separator-Bx_xCUiz.js";import"./Typography-DSZWJPBy.js";import"./tooltip-BYsIAG_V.js";/* empty css                 */import"./overlay-anchored-DogfLQOx.js";import"./numeric-defaults-Vreoz46H.js";import"./TooltipProvider-BrtEjF58.js";import"./ReactStore-hRAimSMX.js";import"./index-HMjhDYT-.js";import"./index-Kd67dJ_k.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-D2wh1ym1.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CVN2T5VX.js";import"./with-selector-Cmy6GW9-.js";import"./FloatingRootStore-ZsRmaBrF.js";import"./useOpenChangeComplete-CuKiJsiB.js";import"./useAnimationFrame-BzniOIrg.js";import"./useOnMount-DQ-4ceYv.js";import"./useTimeout-DnLln9hq.js";import"./useTransitionStatus-CndqyST6.js";import"./store-jqR0BDrY.js";import"./useValueAsRef-Dqk9hudp.js";import"./useBaseUiId-GDb0csOU.js";import"./safePolygon-x0r725IX.js";import"./useFocus-_virB6tS.js";import"./usePopupHandleStore-DApf2zSB.js";import"./FloatingPortalLite-CvZ_relB.js";import"./usePositioner-BZXEpORW.js";import"./DirectionContext-C-jqksko.js";import"./as-child-button-BlpFGoug.js";import"./overlay-events-Cb5Rl2Cp.js";/* empty css                            */import"./PopoverPopup-BjBKHCBn.js";import"./useTriggerFocusGuards-BO0gXX5M.js";import"./useOpenInteractionType-qLOkdt5g.js";import"./useValueChanged-OfWcxJeF.js";import"./inertValue-E96W_XNT.js";import"./useTriggerSwitchTransition-Cn8g0r_V.js";import"./useAnchoredPopupScrollLock-DCxz05Tu.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CkyCxEEu.js";import"./PreviewCardPopup-CCZUcUV1.js";import"./use-group-length-D3tN4HAo.js";import"./useTranslation-C8aTydDf.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,Ct={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
