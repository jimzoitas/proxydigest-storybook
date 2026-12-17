import{L as l}from"./LandingPage-B2V76ykl.js";import"./iframe-D6pewhp1.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BLKBIN1n.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BU5P3bhK.js";import"./useRender-DXh4KptO.js";import"./useRenderElement-BOkd_san.js";import"./Indicator-3D5mHkI5.js";import"./cn-a2cGjBH1.js";import"./Button-GXEbivW2.js";import"./useButton-BSnY28uM.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Dfv8Abo3.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BfTKLjxN.js";import"./createLucideIcon-BLzo1Hym.js";import"./separator-Bq_yUp4U.js";import"./Separator-DHNYiC-9.js";import"./Typography-37kUuVmv.js";import"./tooltip-2wWcptS0.js";/* empty css                 */import"./overlay-anchored-bOu81zPb.js";import"./numeric-defaults-C-yACbsU.js";import"./TooltipProvider-BamBbYmo.js";import"./ReactStore-Brbf8ahD.js";import"./index-XmN2S7Aq.js";import"./index-CPaHu1Xz.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-NMiWu9N9.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DW3NF5eN.js";import"./with-selector-F1YhlwaN.js";import"./FloatingRootStore-By8YKxzb.js";import"./useOpenChangeComplete-CgIEjE1p.js";import"./useAnimationFrame-CMkhCmMp.js";import"./useOnMount-BInOW9NF.js";import"./useTimeout-BxmVOsqb.js";import"./useTransitionStatus-BXGxE9SN.js";import"./store-DjIEf7AY.js";import"./useValueAsRef-CB4powU5.js";import"./useBaseUiId-_w7Gpp03.js";import"./safePolygon-BIgiCGOM.js";import"./useFocus-BE8R3xCB.js";import"./usePopupHandleStore-vi-6DTNz.js";import"./FloatingPortalLite-BY55FVfk.js";import"./usePositioner-hKZDf_Ls.js";import"./DirectionContext-Cbu1m0pI.js";import"./as-child-button-J85vstXb.js";import"./overlay-events-6GcHhC_c.js";/* empty css                            */import"./PopoverPopup-D95CecHW.js";import"./useTriggerFocusGuards-D41pQAWy.js";import"./useOpenInteractionType-XK8dIsPW.js";import"./useValueChanged-ByDUdxQu.js";import"./inertValue-Bss01lMJ.js";import"./useTriggerSwitchTransition-B4VK6gB-.js";import"./useAnchoredPopupScrollLock-DEfo1hhc.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-fYNzCl9M.js";import"./PreviewCardPopup-CoYjsi0m.js";import"./use-group-length-Bco5A9Ot.js";import"./useTranslation-CBYchShS.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,Ct={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
