import{L as l}from"./LandingPage-Bg463A-A.js";import"./iframe-CfKBnCUd.js";import"./preload-helper-PPVm8Dsz.js";import"./button-c76I_tU3.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DNusnqAx.js";import"./useRender-DMd5YUHM.js";import"./useRenderElement-Dmrbhuur.js";import"./Indicator-CMcnCfuK.js";import"./cn-a2cGjBH1.js";import"./Button-BUg9ec9J.js";import"./useButton-BAU3lwms.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BglMdVdz.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BOtkCW1F.js";import"./createLucideIcon-CshIKdXh.js";import"./separator-Bo371I0q.js";import"./Separator-Ce8iWL-h.js";import"./Typography-BVYONtmL.js";import"./tooltip-D1T5_EYK.js";/* empty css                 */import"./overlay-anchored-D4q4B3NF.js";import"./numeric-defaults-CmUSL4q5.js";import"./TooltipProvider-CtmHUHec.js";import"./ReactStore-DQ6uVMVH.js";import"./index-DUJ6hegu.js";import"./index-CGR0KIYx.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DSiXyT6r.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BOwTw7pb.js";import"./with-selector-DSY6396l.js";import"./FloatingRootStore-DsE4WGBW.js";import"./useOpenChangeComplete-BojOYX_D.js";import"./useAnimationFrame-C-xyWkvy.js";import"./useOnMount-DtaYkCmB.js";import"./useTimeout-C5NVk_HA.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-tPLCSNkN.js";import"./store-D4wyFsu9.js";import"./useValueAsRef-DhMwZSuy.js";import"./useBaseUiId-BiWTZ0sb.js";import"./safePolygon-E1fGsQy2.js";import"./useFocus-BgOUS6ej.js";import"./usePopupHandleStore-B00NbtTL.js";import"./FloatingPortalLite-D6I1jRrr.js";import"./usePositioner-9fPbnh5E.js";import"./DirectionContext-kyJDBViA.js";import"./as-child-button-CRQTXkfH.js";import"./overlay-events-HAtPEPXs.js";/* empty css                            */import"./PopoverPopup-BmDXCwrl.js";import"./useTriggerFocusGuards-DiFVs4Hn.js";import"./useOpenInteractionType-DsiEx0sn.js";import"./useValueChanged-PTVN_jcE.js";import"./inertValue-DysnPYIo.js";import"./useTriggerSwitchTransition-DtEeM4lj.js";import"./useAnchoredPopupScrollLock-CMa3NISR.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BV7xBPcd.js";import"./PreviewCardPopup-WEyuBj3o.js";import"./use-group-length-cqh620CS.js";import"./useTranslation-OgPsB4CM.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,kt={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
