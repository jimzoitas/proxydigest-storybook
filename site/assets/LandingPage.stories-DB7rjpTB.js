import{L as l}from"./LandingPage-De_5-9pI.js";import"./iframe-C_NajCmv.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CAZpDB33.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BWZkYnoK.js";import"./useRender-BljVlRtP.js";import"./useRenderElement-Oky_yZGk.js";import"./Indicator-BjOqzFMH.js";import"./cn-a2cGjBH1.js";import"./Button-BS5N4hD0.js";import"./useButton-BfMGQ_qT.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Bj64rDrn.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-EaYISQpa.js";import"./createLucideIcon-ByL-zeXo.js";import"./separator-zHWr4aJf.js";import"./Separator-CO_aQLDA.js";import"./Typography-Cs3hdiAS.js";import"./tooltip-DPXcn1FV.js";/* empty css                 */import"./overlay-anchored-D3Zts6NB.js";import"./numeric-defaults-RYMSUR0g.js";import"./TooltipProvider-BRIhHmOY.js";import"./ReactStore-AoiImyjh.js";import"./index-CS6ffT-t.js";import"./index-VV9ZD8Pt.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-j7CBh-oR.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CcbTaWZo.js";import"./with-selector-DZhfx1XJ.js";import"./FloatingRootStore-Bvjnv4X8.js";import"./useOpenChangeComplete-Dh_an8cN.js";import"./useAnimationFrame-Bz7C0rTf.js";import"./useOnMount-C2vAr-ka.js";import"./useTimeout-D1FrifUv.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-C31eigT1.js";import"./store-B0fGSfLv.js";import"./useValueAsRef-QHKzMfH4.js";import"./useBaseUiId-D_BajZXG.js";import"./safePolygon-BDTHIObP.js";import"./useFocus-RQnf9PLX.js";import"./usePopupHandleStore-BP_EayYV.js";import"./FloatingPortalLite-Db8jg2R2.js";import"./usePositioner-CSs8aGmG.js";import"./DirectionContext-sU5yFv96.js";import"./as-child-button-CgUH1-1W.js";import"./overlay-events-CT-Ih2KT.js";/* empty css                            */import"./PopoverPopup-7VIGOUE8.js";import"./useTriggerFocusGuards-DQ522134.js";import"./useOpenInteractionType-CZGIxFvd.js";import"./useValueChanged-Ckbowpbr.js";import"./inertValue-DsPTeTQ3.js";import"./useTriggerSwitchTransition-ilO0ZESH.js";import"./useAnchoredPopupScrollLock-5OtsMAjx.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-kLoJlMCJ.js";import"./PreviewCardPopup-BYwby8Fl.js";import"./use-group-length-iHOWXoNs.js";import"./useTranslation-BpiV2z6-.js";const{expect:n,fn:s,userEvent:m,within:d}=__STORYBOOK_MODULE_TEST__,kt={title:"Page layouts/Feature Landing",component:l,tags:["autodocs"],args:{title:"Explore formulation guidance",description:"A quiet introduction to a product area.",footer:"Early access",actionButtons:[{label:"Open local example",variant:"default",onClick:s()},{label:"Unavailable example",variant:"secondary",disabled:!0,onClick:s()}]},argTypes:{actionButtons:{control:!1},onGetStarted:{control:!1}},parameters:{docs:{description:{component:"The existing landing shell owns the centered title, explanatory copy, optional explicit actionButtons and early-access footer. Supply native button callbacks and disabled state; action labels must describe destinations or actions. With no actionButtons, the original Learn More visual and footer remain. Learn More currently has no callback in source; the legacy onGetStarted prop is accepted but unused. This page does not fabricate navigation for that placeholder. Explicit host actions are tested separately. Product modules choose their copy, permission visibility and routing."}}}},t={},e={play:async({canvasElement:p,args:c})=>{const i=d(p);await m.click(i.getByRole("button",{name:"Open local example"})),await n(c.actionButtons?.[0].onClick).toHaveBeenCalledTimes(1),await n(i.getByRole("button",{name:"Unavailable example"})).toBeDisabled()}},o={args:{actionButtons:void 0}},r={args:{title:"Develop and compare a complete collection of product concepts",description:"This longer explanation exercises natural wrapping without prescribing a product-specific route, request, authorization rule or success message."}},a={parameters:{docs:{description:{story:"Centered content frame → title and description → explicit action group OR authored early-access footer. The landing CSS file owns layout tokens; Button/Typography/Separator own their nested styles."}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
