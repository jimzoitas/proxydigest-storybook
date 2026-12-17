import{L as l}from"./LandingPage-B9TVAszh.js";import"./iframe-kaZhZ5kv.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CXRTHBaG.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-7rVgp6SF.js";import"./useRender-B8p5yt7V.js";import"./useRenderElement-CSKvWshP.js";import"./Indicator-7EM43Z88.js";import"./cn-a2cGjBH1.js";import"./Button-tIgOVh7Q.js";import"./useButton-YAJ49N8-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-0aoN1t2m.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DvzZ7tVK.js";import"./createLucideIcon-DVygHP9j.js";import"./separator-DX1rludV.js";import"./Separator-BsOib9BN.js";import"./Typography-B23AT_Xx.js";import"./tooltip-BG03vBcB.js";/* empty css                 */import"./overlay-anchored-CTikkWYl.js";import"./numeric-defaults-C-yACbsU.js";import"./TooltipProvider-BiQ3_0W0.js";import"./ReactStore-Cmes05aP.js";import"./index-BlLHzIUY.js";import"./index-DY7IXam_.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Cm2WIaOq.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B0dbtYlY.js";import"./with-selector-DAT0GCuc.js";import"./FloatingRootStore-BeKZlcvr.js";import"./useOpenChangeComplete-CZ6CLb8K.js";import"./useAnimationFrame-DQgg7rGz.js";import"./useOnMount-D5XuR2U_.js";import"./useTimeout-B_Q0RS63.js";import"./useTransitionStatus-C45S3bye.js";import"./store-D0kUV3qM.js";import"./useValueAsRef-BA5wy_DM.js";import"./useBaseUiId-DrzR6nNk.js";import"./safePolygon-Zp5Vbfbr.js";import"./useFocus-B0le0Bf-.js";import"./usePopupHandleStore-Q633bILy.js";import"./FloatingPortalLite-ofUyJKYf.js";import"./usePositioner-CSieijFO.js";import"./DirectionContext-CC6y-viV.js";import"./as-child-button-BpnISe3u.js";import"./overlay-events-uTTJX4RI.js";/* empty css                            */import"./PopoverPopup-D7XGalDH.js";import"./useTriggerFocusGuards-DZaJqIJV.js";import"./useOpenInteractionType-ClX69CMY.js";import"./useValueChanged-CNQ9MUsP.js";import"./inertValue-BadOCdgS.js";import"./useTriggerSwitchTransition-BcfqXweE.js";import"./useAnchoredPopupScrollLock-fLUprwce.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BT8lbxBl.js";import"./PreviewCardPopup-CnKQOM38.js";import"./use-group-length-Bm9pidVs.js";import"./useTranslation-FfabEu5S.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,Ct={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
