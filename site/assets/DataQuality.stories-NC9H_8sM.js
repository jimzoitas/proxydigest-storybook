import{j as t}from"./iframe-DzJC_pz5.js";/* empty css                      */import{R as w,M as f,E as D,D as v,a as x}from"./RegenerateHint-C2lTE7yb.js";import"./preload-helper-PPVm8Dsz.js";import"./button-SXdMF_4b.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DDZrYnvb.js";import"./useRender-Dz1yABgN.js";import"./useRenderElement-DI-VUEeH.js";import"./Indicator-EsYnUE34.js";import"./cn-a2cGjBH1.js";import"./Button-CvTGm8Oy.js";import"./useButton-HFbwFBBg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-1FWGX0fU.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-C-XQISZq.js";import"./createLucideIcon-BpZ0CQ0g.js";import"./Typography-D-fHX1T1.js";import"./tooltip-DyeMwdHe.js";/* empty css                 */import"./overlay-anchored-ZJQnzIUs.js";import"./numeric-defaults-DiayYBSE.js";import"./TooltipProvider-nycc2gke.js";import"./ReactStore-BQtQpz1U.js";import"./index-C8X9fELO.js";import"./index-dBr8Gtx_.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B8AgFhvu.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BUmLZqAk.js";import"./with-selector-CX3UGRYx.js";import"./FloatingRootStore-n0L0dsXl.js";import"./useOpenChangeComplete-Cp6n8meT.js";import"./useAnimationFrame-BX10vh-K.js";import"./useOnMount-BSItqQ9r.js";import"./useTimeout-jQ2bNSMx.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Wbou1yZJ.js";import"./store-Bs9Xlo-v.js";import"./useValueAsRef-cxVSMg3j.js";import"./useBaseUiId-gQu3TFJH.js";import"./safePolygon-CqChea4Q.js";import"./useFocus-Cxo9_t6u.js";import"./usePopupHandleStore-J8YKADGY.js";import"./FloatingPortalLite-xZ1ua9D2.js";import"./usePositioner-CD5km3Ji.js";import"./DirectionContext-DbxmK-7G.js";import"./as-child-button-DkameqMW.js";import"./overlay-events-CqE5VsKh.js";/* empty css                            */import"./PopoverPopup-C2Pcj2PW.js";import"./useTriggerFocusGuards-C5T1QZ4F.js";import"./useOpenInteractionType-CbrZB51i.js";import"./useValueChanged-CBcNcRqB.js";import"./inertValue-e_XlmhIm.js";import"./useTriggerSwitchTransition-DfGaiZZH.js";import"./useAnchoredPopupScrollLock-C9Nv9TEl.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BN5ohzPl.js";import"./PreviewCardPopup-CPQAhTtq.js";import"./use-group-length-D826URfB.js";import"./index-C6spud9v.js";import"./trackPosthogEvent-CSTugvm7.js";import"./store-C89DISBs.js";import"./index-BQtWxsvZ.js";import"./helpers-BI1VTZ54.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-D15mkPmk.js";import"./schemas-CZ5Z7o0w.js";import"./scale-C-lAMzts.js";import"./flask-conical-m51ARZWo.js";import"./square-pen-CsGZyofW.js";import"./index-CtgZryIr.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./useTranslation-JlW_diyy.js";import"./triangle-alert-BWnfbBT6.js";import"./x-DMKDY2Qd.js";import"./tooltip-core-CWk09Xq1.js";import"./badge-C6brVh9d.js";const{expect:a,userEvent:I,within:i}=__STORYBOOK_MODULE_TEST__,k=[{code:"missing_density",name:"Missing density",description:"No density is stored for this ingredient.",affectedResources:[{resourceType:"ingredient",resourceId:12,resourceName:"Oat flour"}]}];function y({empty:e,dismissible:s,showDetails:b,hasDensity:h,volumeUnit:B,estimated:E,showRegenerate:T}){const g=e?[]:k;return t.jsxs("div",{className:"pf-story-data-quality-examples",children:[t.jsx(x,{disclaimers:g,dismissible:s,showDetails:b}),t.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[t.jsx("span",{children:"Oat flour — 20 mL"}),t.jsx(v,{disclaimers:g}),t.jsx(f,{hasDensity:h==="unknown"?void 0:h==="available",isVolumeUnit:B}),E&&t.jsx(D,{})]}),t.jsx(w,{show:T})]})}const nt={title:"Components/Feedback/Data Quality",component:y,subcomponents:{DisclaimerBanner:x,DisclaimerIndicator:v,EstimatedBadge:D,MissingDensityMarker:f,RegenerateHint:w},tags:["autodocs"],args:{empty:!1,dismissible:!0,showDetails:!1,hasDensity:"missing",volumeUnit:!0,estimated:!0,showRegenerate:!0},argTypes:{hasDensity:{control:"inline-radio",options:["missing","available","unknown"]}},parameters:{docs:{description:{component:"Actual disclaimer and density indicators. DisclaimerBanner accepts the backend Disclaimer[] shape, optional title/description, dismissible (default true), showDetails (default false), and optional dismissKey. With a resource key, dismissal is scoped in sessionStorage to the disclaimer fingerprint; changed resource/gaps reappear. Without a key this fixture dismisses only in memory. Empty input renders no banner/indicator. The compact indicator and estimated badge expose their tooltip by keyboard focus. MissingDensityMarker renders only when hasDensity is explicitly false AND isVolumeUnit=true; unknown never invents a warning. EstimatedBadge supports a tooltip override. RegenerateHint is informational and conditional on show, not an action. Hosts select relevant server disclaimers and own calculations/regeneration; fixtures do not certify calculated nutrition or execute AI requests. Dismissal retains the product analytics event."}}},render:e=>t.jsx(y,{...e})},r={},n={args:{showDetails:!0}},o={play:async({canvasElement:e})=>{const s=i(e);await I.click(s.getByTestId("disclaimer-banner-dismiss")),await a(s.queryByRole("alert")).not.toBeInTheDocument()}},m={args:{dismissible:!1},play:async({canvasElement:e})=>{await a(i(e).queryByTestId("disclaimer-banner-dismiss")).not.toBeInTheDocument()}},c={args:{hasDensity:"unknown"},play:async({canvasElement:e})=>{await a(i(e).queryByTestId("missing-density-marker")).not.toBeInTheDocument()}},p={args:{volumeUnit:!1},play:async({canvasElement:e})=>{await a(i(e).queryByTestId("missing-density-marker")).not.toBeInTheDocument()}},l={args:{empty:!0,estimated:!1,showRegenerate:!1,hasDensity:"available"},play:async({canvasElement:e})=>{await a(i(e).queryByRole("alert")).not.toBeInTheDocument()}},d={play:async({canvasElement:e})=>{const s=i(e).getByTestId("disclaimer-indicator");s.focus(),await a(s).toHaveFocus(),await a(s).toHaveAccessibleName()}},u={render:e=>t.jsxs("div",{className:"pf-story-stack",children:[t.jsxs("ol",{children:[t.jsx("li",{children:"Summary banner announces a server data gap."}),t.jsx("li",{children:"Optional authored detail list identifies affected resources."}),t.jsx("li",{children:"Row indicators explain local warning/estimate conditions."}),t.jsx("li",{children:"Regeneration hint remains informational; the host owns the action."})]}),t.jsx(y,{...e})]})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    showDetails: true
  }
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByTestId("disclaimer-banner-dismiss"));
    await expect(c.queryByRole("alert")).not.toBeInTheDocument();
  }
}`,...o.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    dismissible: false
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByTestId("disclaimer-banner-dismiss")).not.toBeInTheDocument();
  }
}`,...m.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    hasDensity: "unknown"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByTestId("missing-density-marker")).not.toBeInTheDocument();
  }
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    volumeUnit: false
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByTestId("missing-density-marker")).not.toBeInTheDocument();
  }
}`,...p.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    empty: true,
    estimated: false,
    showRegenerate: false,
    hasDensity: "available"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByRole("alert")).not.toBeInTheDocument();
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const indicator = within(canvasElement).getByTestId("disclaimer-indicator");
    indicator.focus();
    await expect(indicator).toHaveFocus();
    await expect(indicator).toHaveAccessibleName();
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-story-stack">
      <ol>
        <li>Summary banner announces a server data gap.</li>
        <li>Optional authored detail list identifies affected resources.</li>
        <li>Row indicators explain local warning/estimate conditions.</li>
        <li>
          Regeneration hint remains informational; the host owns the action.
        </li>
      </ol>
      <DataQualityExample {...args} />
    </div>
}`,...u.parameters?.docs?.source}}};const ot=["Playground","Details","Dismiss","NonDismissible","UnknownDensity","MassUnit","Empty","KeyboardIndicator","Anatomy"];export{u as Anatomy,n as Details,o as Dismiss,l as Empty,d as KeyboardIndicator,p as MassUnit,m as NonDismissible,r as Playground,c as UnknownDensity,ot as __namedExportsOrder,nt as default};
