import{L as l}from"./LandingPage-Cf0C6oCa.js";import"./iframe-B8jzEEzP.js";import"./preload-helper-PPVm8Dsz.js";import"./button-B3VuzcSk.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CZWqqHyL.js";import"./useRender-Bo8AHMLe.js";import"./useRenderElement-QMcY6A5A.js";import"./Indicator-C0RUzos6.js";import"./cn-a2cGjBH1.js";import"./Button-GZEhTCyI.js";import"./useButton-CIQIUuJy.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DP8rCvI3.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CgZY5l7m.js";import"./createLucideIcon-Br48GKQ4.js";import"./separator-1MQxnGuH.js";import"./Separator-LxuqF4jg.js";import"./Typography-BKFD7jwf.js";import"./tooltip-CfLhHFMv.js";/* empty css                 */import"./overlay-anchored-DAbBL36S.js";import"./numeric-defaults-CEb0hA8-.js";import"./TooltipProvider-B0UlEd7j.js";import"./ReactStore-DLIC2IOd.js";import"./index-CejId_kJ.js";import"./index-CIWUis4P.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C9JTGsHr.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BBcmYiMU.js";import"./with-selector-BUXQ-0EO.js";import"./FloatingRootStore-C6vwVA4m.js";import"./useOpenChangeComplete-D2qjDoOM.js";import"./useAnimationFrame-B8YxL7sD.js";import"./useOnMount-DvFn4yYb.js";import"./useTimeout-By9DTCiv.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DmmDBWVP.js";import"./store-BSVduPqv.js";import"./useValueAsRef-DgNcL15k.js";import"./useBaseUiId-vfe6kHmP.js";import"./safePolygon-DW7PA3e6.js";import"./useFocus-BNPKCXtV.js";import"./usePopupHandleStore-DMuh8Uu0.js";import"./FloatingPortalLite-Do2padwe.js";import"./usePositioner-C28iCmjI.js";import"./DirectionContext-CBrjYQSS.js";import"./as-child-button-CoyLrjhz.js";import"./overlay-events-Dvn6vDU7.js";/* empty css                            */import"./PopoverPopup-l5W85JbO.js";import"./useTriggerFocusGuards-DK1UZUY0.js";import"./useOpenInteractionType-DVTXAM-X.js";import"./useValueChanged-h-cXGPMK.js";import"./inertValue-PvHm3CxS.js";import"./useTriggerSwitchTransition-DTVdKJYb.js";import"./useAnchoredPopupScrollLock-C_ScIf-_.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-EK8DYDBW.js";import"./PreviewCardPopup-BrlknvXR.js";import"./use-group-length-vxG9nSw0.js";import"./useTranslation-tvnikKBf.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,kt={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
