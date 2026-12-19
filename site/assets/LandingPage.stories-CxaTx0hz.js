import{L as l}from"./LandingPage-BDponXmJ.js";import"./iframe-CF2z4Ws0.js";import"./preload-helper-PPVm8Dsz.js";import"./button-fe24qMfv.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BrnL44dB.js";import"./useRender-BOSIaLtl.js";import"./useRenderElement-BVlZt_kw.js";import"./Indicator-ETZHz19Y.js";import"./cn-a2cGjBH1.js";import"./Button-BEr3LKH-.js";import"./useButton-Dm-T6542.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CGVigsOD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-3HMltRuU.js";import"./createLucideIcon-DYnutoXH.js";import"./separator-Bg2Mhg7A.js";import"./Separator-CRqWwKkj.js";import"./Typography-DgB_evzi.js";import"./tooltip-BIwR1ifu.js";/* empty css                 */import"./overlay-anchored-CJs44GiG.js";import"./numeric-defaults-BBH2NAi5.js";import"./TooltipProvider-CKyoN9BS.js";import"./ReactStore-Diz_9EPI.js";import"./index-Ph_atVTc.js";import"./index-a-DXLTaZ.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DpGyF_67.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Cjl83e0d.js";import"./with-selector-CWBhjIMH.js";import"./FloatingRootStore-CVbGQO-X.js";import"./useOpenChangeComplete-B2xS3UzN.js";import"./useAnimationFrame-L-HbKs6Q.js";import"./useOnMount-DfKOv3SJ.js";import"./useTimeout-B77OUowz.js";import"./useTransitionStatus-dfgLb1Df.js";import"./store-DNZEgV7x.js";import"./useValueAsRef-tnYAwnbP.js";import"./useBaseUiId-BkmxpZzc.js";import"./safePolygon-CZmMmq8T.js";import"./useFocus-BjcPp8Oc.js";import"./usePopupHandleStore-DcLp69LB.js";import"./FloatingPortalLite-BrmeB071.js";import"./usePositioner-BNhB3pWF.js";import"./DirectionContext-DnvoCqye.js";import"./as-child-button-BApjSmwu.js";import"./overlay-events-Do1GZ1fI.js";/* empty css                            */import"./PopoverPopup-DjKfVe1c.js";import"./useTriggerFocusGuards-n5K5El6C.js";import"./useOpenInteractionType-Bmta83N9.js";import"./useValueChanged-A7HEWwG-.js";import"./inertValue-Dtvg3_Ul.js";import"./useTriggerSwitchTransition-Ckm5AsIR.js";import"./useAnchoredPopupScrollLock-D9zgCeLg.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DuPvxjTZ.js";import"./PreviewCardPopup-BLA_7h88.js";import"./use-group-length-HzJz2Bnm.js";import"./useTranslation-jjTlVt-8.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,Ct={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
