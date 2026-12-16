import{L as l}from"./LandingPage-BBpQZ3Do.js";import"./iframe-D8S5MNdX.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CzhQXJWj.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Cofs0stV.js";import"./useRender-X-hlYvqE.js";import"./useRenderElement-COzqWbNh.js";import"./Indicator-DQYvWCqM.js";import"./cn-a2cGjBH1.js";import"./Button-DusACOk4.js";import"./useButton-7e9uAYrm.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-RMdjXVwl.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BliaaO8B.js";import"./createLucideIcon-oeGwHsPO.js";import"./separator-ByyAyDRl.js";import"./Separator-CpHfXucu.js";import"./Typography-CEcj413o.js";import"./tooltip-c6lExgy4.js";/* empty css                 */import"./overlay-anchored-DYRI2X9G.js";import"./numeric-defaults-Vreoz46H.js";import"./TooltipProvider-gV9zAD1Y.js";import"./ReactStore-khkqT1_0.js";import"./index-Dlpd8YPf.js";import"./index-C_FVbYJJ.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts--gFok32Y.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Cufv4lSD.js";import"./with-selector-COhsLUIH.js";import"./FloatingRootStore-DhPh9M3j.js";import"./useOpenChangeComplete-BzubxjV0.js";import"./useAnimationFrame-BnvT0hf7.js";import"./useOnMount-CT5XZGJl.js";import"./useTimeout-DlcYvJKd.js";import"./useTransitionStatus-C27r3pOF.js";import"./store-ZeiAhOKC.js";import"./useValueAsRef-CiANEltO.js";import"./useBaseUiId-ClZODKae.js";import"./safePolygon-DTFqDnNE.js";import"./useFocus-Dy4LHD6z.js";import"./usePopupHandleStore-DgSMiFui.js";import"./FloatingPortalLite-Bqq6kgSr.js";import"./usePositioner-BRiQex0C.js";import"./DirectionContext-Cqj0TBgg.js";import"./as-child-button-CQlLP6Zx.js";import"./overlay-events-B7sIa7Md.js";/* empty css                            */import"./PopoverPopup-DvQKnWJN.js";import"./useTriggerFocusGuards-DEPTz5O0.js";import"./useOpenInteractionType-Bp-pZyD6.js";import"./useValueChanged-BEnagsRd.js";import"./inertValue-VfIKDnyX.js";import"./useTriggerSwitchTransition-DbVFltE3.js";import"./useAnchoredPopupScrollLock-B_ncxVpG.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C_FxD68v.js";import"./PreviewCardPopup-UIKty3Td.js";import"./use-group-length-BygPbMTr.js";import"./useTranslation-D-FDuoWO.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,Ct={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
