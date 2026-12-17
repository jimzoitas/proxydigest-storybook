import{L as l}from"./LandingPage-QBUvYG25.js";import"./iframe-BjvWPnyK.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Bue4b2zr.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DeEh5QDt.js";import"./useRender-5hwJWj-m.js";import"./useRenderElement-CUxYBNVD.js";import"./Indicator-BbUXynrK.js";import"./cn-a2cGjBH1.js";import"./Button-Cx8JiHJ9.js";import"./useButton-D4TaSAup.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Jypue9m7.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Di1N_ncT.js";import"./createLucideIcon-Cst-62XH.js";import"./separator-Cr8n-EVI.js";import"./Separator-H4a7VefF.js";import"./Typography-Dfc-la4F.js";import"./tooltip-DWhsx1ZW.js";/* empty css                 */import"./overlay-anchored-CAWLfGyA.js";import"./numeric-defaults-BBH2NAi5.js";import"./TooltipProvider-DXJle5Rn.js";import"./ReactStore-CXZSuGts.js";import"./index-BR426Zdn.js";import"./index-BNIh_lgU.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DmR8x-tc.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Csep_xQR.js";import"./with-selector-BfxszuUV.js";import"./FloatingRootStore-BJ3RDSmT.js";import"./useOpenChangeComplete-B0mV3NUQ.js";import"./useAnimationFrame-KE0rP50r.js";import"./useOnMount-QWsl7amc.js";import"./useTimeout-CG8Utu8N.js";import"./useTransitionStatus-C9Ma2ERp.js";import"./store-BYvbM3Jq.js";import"./useValueAsRef-Bpk55vz3.js";import"./useBaseUiId-BxgKKo5T.js";import"./safePolygon-CGDnFCJy.js";import"./useFocus-DeqVpcQJ.js";import"./usePopupHandleStore-D2Mi7w5A.js";import"./FloatingPortalLite-B5nuJI0h.js";import"./usePositioner-DZCb8KGW.js";import"./DirectionContext-CiXpF0HC.js";import"./as-child-button-DS75Nye9.js";import"./overlay-events-DF8aqJ2Z.js";/* empty css                            */import"./PopoverPopup-BE_kYOgj.js";import"./useTriggerFocusGuards-CLjJVQEZ.js";import"./useOpenInteractionType-B_c1pxD5.js";import"./useValueChanged-CCLhPkH7.js";import"./inertValue-dwsUwOpw.js";import"./useTriggerSwitchTransition-DjIxh34m.js";import"./useAnchoredPopupScrollLock-BnI-olqs.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BN0baKtO.js";import"./PreviewCardPopup-IUUwqY8M.js";import"./use-group-length-BhnCW1W9.js";import"./useTranslation-DQ-sntod.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,Ct={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
