import{j as t}from"./iframe-CC4xfohG.js";/* empty css                      */import{R as w,M as f,E as D,D as v,a as x}from"./RegenerateHint-PQ9lYxUZ.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BC_jZxHf.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DXOaRdON.js";import"./useRender-1KxjkAnE.js";import"./useRenderElement-BTdmyhq1.js";import"./Indicator-DSb2X4Bo.js";import"./cn-a2cGjBH1.js";import"./Button-CMmkNoZh.js";import"./useButton-Dw8X9zKd.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-9ajZI-5L.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CcnsheQS.js";import"./createLucideIcon-CUqdYjQb.js";import"./Typography-Cz11ryDM.js";import"./tooltip-CitJbpEs.js";/* empty css                 */import"./overlay-anchored-BGRJNjja.js";import"./numeric-defaults-CmUSL4q5.js";import"./TooltipProvider-DlVUhOlo.js";import"./ReactStore-DVqt8icx.js";import"./index-C4lG6a2W.js";import"./index-uttTCJnH.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Bi7F3qgA.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-B9VHqPon.js";import"./with-selector-DyxRs6m3.js";import"./FloatingRootStore-CZAmufsi.js";import"./useOpenChangeComplete-BYymFVSQ.js";import"./useAnimationFrame-CjjaNLBO.js";import"./useOnMount-B9tgddWb.js";import"./useTimeout-DlfsRdaP.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DttD-Ajk.js";import"./store-DsP28VA9.js";import"./useValueAsRef-BSn1UjNr.js";import"./useBaseUiId-DAqsHjBI.js";import"./safePolygon-Bnc0K67E.js";import"./useFocus-BXx8PWBV.js";import"./usePopupHandleStore-BdoqzKKB.js";import"./FloatingPortalLite-YQS5g8ig.js";import"./usePositioner-bVtniPRO.js";import"./DirectionContext-51BaePZU.js";import"./as-child-button-CRSb1gvM.js";import"./overlay-events-BHyEzgiZ.js";/* empty css                            */import"./PopoverPopup-JTTTBomT.js";import"./useTriggerFocusGuards-BJF2DLUD.js";import"./useOpenInteractionType-D16Djopo.js";import"./useValueChanged-B8t_zLF8.js";import"./inertValue-Dt1uCQPP.js";import"./useTriggerSwitchTransition-C6NColXc.js";import"./useAnchoredPopupScrollLock-B9bQw3tA.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DcIy_tKr.js";import"./PreviewCardPopup-CnUsBHln.js";import"./use-group-length-8RtZHRrw.js";import"./index-C6spud9v.js";import"./trackPosthogEvent-CV-0f4tO.js";import"./store-oClJ6eQW.js";import"./index-BQtWxsvZ.js";import"./helpers-Db3WKfiE.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-CgCucBkz.js";import"./schemas-C5jySIcZ.js";import"./scale-ERVD2vCZ.js";import"./flask-conical-CnjAWTLU.js";import"./square-pen-qpw8blg_.js";import"./index-CJGI9wRA.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./useTranslation-fcQqTp9y.js";import"./triangle-alert-DM8B6hCf.js";import"./x-DeK8S5zS.js";import"./tooltip-core-BfUp0N5a.js";import"./badge-Cl5jIjqN.js";const{expect:a,userEvent:I,within:i}=__STORYBOOK_MODULE_TEST__,k=[{code:"missing_density",name:"Missing density",description:"No density is stored for this ingredient.",affectedResources:[{resourceType:"ingredient",resourceId:12,resourceName:"Oat flour"}]}];function y({empty:e,dismissible:s,showDetails:b,hasDensity:h,volumeUnit:B,estimated:E,showRegenerate:T}){const g=e?[]:k;return t.jsxs("div",{className:"pf-story-data-quality-examples",children:[t.jsx(x,{disclaimers:g,dismissible:s,showDetails:b}),t.jsxs("div",{className:"pf-story-comfortable-toolbar",children:[t.jsx("span",{children:"Oat flour — 20 mL"}),t.jsx(v,{disclaimers:g}),t.jsx(f,{hasDensity:h==="unknown"?void 0:h==="available",isVolumeUnit:B}),E&&t.jsx(D,{})]}),t.jsx(w,{show:T})]})}const nt={title:"Components/Feedback/Data Quality",component:y,subcomponents:{DisclaimerBanner:x,DisclaimerIndicator:v,EstimatedBadge:D,MissingDensityMarker:f,RegenerateHint:w},tags:["autodocs"],args:{empty:!1,dismissible:!0,showDetails:!1,hasDensity:"missing",volumeUnit:!0,estimated:!0,showRegenerate:!0},argTypes:{hasDensity:{control:"inline-radio",options:["missing","available","unknown"]}},parameters:{docs:{description:{component:"Actual disclaimer and density indicators. DisclaimerBanner accepts the backend Disclaimer[] shape, optional title/description, dismissible (default true), showDetails (default false), and optional dismissKey. With a resource key, dismissal is scoped in sessionStorage to the disclaimer fingerprint; changed resource/gaps reappear. Without a key this fixture dismisses only in memory. Empty input renders no banner/indicator. The compact indicator and estimated badge expose their tooltip by keyboard focus. MissingDensityMarker renders only when hasDensity is explicitly false AND isVolumeUnit=true; unknown never invents a warning. EstimatedBadge supports a tooltip override. RegenerateHint is informational and conditional on show, not an action. Hosts select relevant server disclaimers and own calculations/regeneration; fixtures do not certify calculated nutrition or execute AI requests. Dismissal retains the product analytics event."}}},render:e=>t.jsx(y,{...e})},r={},n={args:{showDetails:!0}},o={play:async({canvasElement:e})=>{const s=i(e);await I.click(s.getByTestId("disclaimer-banner-dismiss")),await a(s.queryByRole("alert")).not.toBeInTheDocument()}},m={args:{dismissible:!1},play:async({canvasElement:e})=>{await a(i(e).queryByTestId("disclaimer-banner-dismiss")).not.toBeInTheDocument()}},c={args:{hasDensity:"unknown"},play:async({canvasElement:e})=>{await a(i(e).queryByTestId("missing-density-marker")).not.toBeInTheDocument()}},p={args:{volumeUnit:!1},play:async({canvasElement:e})=>{await a(i(e).queryByTestId("missing-density-marker")).not.toBeInTheDocument()}},l={args:{empty:!0,estimated:!1,showRegenerate:!1,hasDensity:"available"},play:async({canvasElement:e})=>{await a(i(e).queryByRole("alert")).not.toBeInTheDocument()}},d={play:async({canvasElement:e})=>{const s=i(e).getByTestId("disclaimer-indicator");s.focus(),await a(s).toHaveFocus(),await a(s).toHaveAccessibleName()}},u={render:e=>t.jsxs("div",{className:"pf-story-stack",children:[t.jsxs("ol",{children:[t.jsx("li",{children:"Summary banner announces a server data gap."}),t.jsx("li",{children:"Optional authored detail list identifies affected resources."}),t.jsx("li",{children:"Row indicators explain local warning/estimate conditions."}),t.jsx("li",{children:"Regeneration hint remains informational; the host owns the action."})]}),t.jsx(y,{...e})]})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
