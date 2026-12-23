import{L as l}from"./LandingPage-CNFKOIhJ.js";import"./iframe-D7ecLITh.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BGU3sOP-.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Ci8D48Q5.js";import"./useRender-BZL4CTuo.js";import"./useRenderElement-COqxEoAy.js";import"./Indicator-Djz63UnP.js";import"./cn-a2cGjBH1.js";import"./Button-C2oGO5_E.js";import"./useButton-CRZ_FgHV.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-pwCGSsOl.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Caw8uhMV.js";import"./createLucideIcon-DA5lIqZ3.js";import"./separator-B1cyswne.js";import"./Separator-DcEG0bta.js";import"./Typography-B8UHHXKD.js";import"./tooltip-RS66i194.js";/* empty css                 */import"./overlay-anchored-CLLAL9SY.js";import"./numeric-defaults-Da8AK_45.js";import"./TooltipProvider-CWfLPgti.js";import"./ReactStore-BQ0XEPwH.js";import"./index-HZJ1lKLR.js";import"./index-CA8a-HDo.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CsFx4ohV.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D8Znl3ct.js";import"./with-selector-DNWrYQQx.js";import"./FloatingRootStore-CnbWzaiy.js";import"./useOpenChangeComplete-TnWe1FSH.js";import"./useAnimationFrame-B-M0PJfd.js";import"./useOnMount-CcLGciUo.js";import"./useTimeout-Dq9HftfN.js";import"./useTransitionStatus-BofVJ6XF.js";import"./store-D-zqDfcA.js";import"./useValueAsRef-DWyCF8tY.js";import"./useBaseUiId-D-slDWIh.js";import"./safePolygon-aIh6xfKH.js";import"./useFocus-EQY2KGGp.js";import"./usePopupHandleStore-BLPsp8lS.js";import"./FloatingPortalLite-DKTMJOe4.js";import"./usePositioner-BS3FXfxb.js";import"./DirectionContext-LABnY9jb.js";import"./as-child-button-CFWs_7pj.js";import"./overlay-events-C-Rd-Jqs.js";/* empty css                            */import"./PopoverPopup-CRt0gqSN.js";import"./useTriggerFocusGuards-zzyteOEF.js";import"./useOpenInteractionType-BpFlbutO.js";import"./useValueChanged-OFY3pa5G.js";import"./inertValue-BIqI39ot.js";import"./useTriggerSwitchTransition-B6yj-HC3.js";import"./useAnchoredPopupScrollLock-CqQsNn6L.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BnxHT6_I.js";import"./PreviewCardPopup-DG3CVvsf.js";import"./use-group-length-Hha8zmSx.js";import"./useTranslation-CRrBosxp.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,Ct={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
