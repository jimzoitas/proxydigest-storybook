import{L as l}from"./LandingPage-WcHzGwHa.js";import"./iframe-DYGtioNv.js";import"./preload-helper-PPVm8Dsz.js";import"./button-X03ApB4C.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DEgavJSF.js";import"./useRender-BbLL4HO0.js";import"./useRenderElement-DR3yhRnt.js";import"./Indicator-B3J7QFkt.js";import"./cn-a2cGjBH1.js";import"./Button-DJEJvCoY.js";import"./useButton-CZC1Taps.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BXLmo7rr.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BjWcAAyD.js";import"./createLucideIcon-B30igjAy.js";import"./separator-HQ0kzk8K.js";import"./Separator-6Qu0IVOP.js";import"./Typography-Co81abdc.js";import"./tooltip-BmaNJ56p.js";/* empty css                 */import"./overlay-anchored-D8nH3WU-.js";import"./numeric-defaults-RYMSUR0g.js";import"./TooltipProvider-X0oB4fQa.js";import"./ReactStore-CR3ggEkW.js";import"./index-CCW05IfG.js";import"./index-PRhq--oT.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DHJMwsQt.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CGOFJCXM.js";import"./with-selector-BSskySs7.js";import"./FloatingRootStore-C3be6JX-.js";import"./useOpenChangeComplete-J8EMYJEZ.js";import"./useAnimationFrame-BSs2bGIB.js";import"./useOnMount-B-3VP2wt.js";import"./useTimeout-Do_ZeejS.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-D_J_jPTp.js";import"./store-D_tAk4w5.js";import"./useValueAsRef-D7f4RCu5.js";import"./useBaseUiId-NKF3W0KO.js";import"./safePolygon-G0NNuTRR.js";import"./useFocus-Cr_RS8qW.js";import"./usePopupHandleStore-BUu457le.js";import"./FloatingPortalLite-DpXmVHVa.js";import"./usePositioner-BwrgRt0m.js";import"./DirectionContext-2P05GK62.js";import"./as-child-button-BtQ8GhYB.js";import"./overlay-events-CaRYTx_d.js";/* empty css                            */import"./PopoverPopup-BlrWXPC_.js";import"./useTriggerFocusGuards-DIpeFpOt.js";import"./useOpenInteractionType-Ci_5a6JB.js";import"./useValueChanged-MzWuq7IR.js";import"./inertValue-GICdfivF.js";import"./useTriggerSwitchTransition-CY3XOl3_.js";import"./useAnchoredPopupScrollLock-C_KrHU0K.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-N-oV0ow1.js";import"./PreviewCardPopup-Ddp9yHC2.js";import"./use-group-length-C7bC8JFm.js";import"./useTranslation-CKumDcMe.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,kt={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
}`,...a.parameters?.docs?.source}}};const Ot=["Playground","ExplicitActions","EarlyAccessPlaceholder","LongCopy","Anatomy"];export{a as Anatomy,o as EarlyAccessPlaceholder,e as ExplicitActions,r as LongCopy,t as Playground,Ot as __namedExportsOrder,kt as default};
