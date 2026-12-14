import{j as t}from"./iframe-B0dnxg95.js";import{r as w}from"./ai-output-Bv1IBqUA.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-gockN0V1.js";import{B as b}from"./button-CEPx8x9Y.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-CQ8Pc0uI.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-B5-J0V8G.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-C26jlNic.js";import"./overlay-events-BVXS_hWy.js";import"./as-child-button-p-UcbVE6.js";import"./AlertDialogTrigger-ChnagpKJ.js";import"./DialogTrigger-C-WQP151.js";import"./useIsoLayoutEffect-DmjrvSrn.js";import"./useRenderElement-Bb3Qg_j3.js";import"./useOpenInteractionType-BpxN-5Wa.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-CNDi_50O.js";import"./useOnMount-CcKmkGRr.js";import"./useAnimationFrame-Cog-6ru2.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-wKQq4lmZ.js";import"./index-x5Qij0tS.js";import"./index-7SUBgLoJ.js";import"./reason-parts-BC1bOfl3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CbP3mqPb.js";import"./with-selector-BzqyR66D.js";import"./useValueAsRef-bldhe-WH.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DAafvjzp.js";import"./useOpenChangeComplete-T9K1huqN.js";import"./useTransitionStatus-DMaEG2l5.js";import"./useValueChanged-B6lujmvI.js";import"./store-DWolEDNL.js";import"./useButton-Djyzxebc.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DjidA0ov.js";import"./composite-DrRmP47D.js";import"./inertValue-B4clGGSY.js";import"./usePopupHandleStore-BCK1EQDH.js";import"./DialogRoot-quFiBpaR.js";import"./x-CXZrWIWl.js";import"./createLucideIcon-CrsPa8Pl.js";import"./badge-aNDM90NR.js";import"./index-B8k91cqS.js";import"./helpers-CO1IjfMR.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./useTranslation-B8zoky_E.js";import"./accordion-DxMySgMW.js";import"./accordion-xeoPYNVf.js";import"./slot-dlNF2Vgp.js";import"./useRender-D7GJ-Ukh.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-BjbJ9_Y3.js";import"./useControlled-BkDTURGa.js";import"./CompositeList-DzEyCuXR.js";import"./useCompositeListItem-BpJYoiyY.js";import"./useCollapsiblePanel-CyOkNLMK.js";import"./chevron-down-DbDlU3jG.js";import"./skeleton-CYC6QpGX.js";import"./use-api-r85UL4wJ.js";import"./store-D48ltecP.js";import"./index-BQtWxsvZ.js";import"./enums-Dx73SATa.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-C2-QblpE.js";import"./scale-XcY4l_ye.js";import"./flask-conical-DVIOLAoN.js";import"./square-pen-u2OPCyYG.js";import"./index-CJ0AXS71.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./jsonApiHandler-Xg6GN1x0.js";import"./request-ddIDhEsY.js";import"./trackPosthogEvent-CHM5wcq3.js";import"./package-x-1QxBQebl.js";import"./arrow-up-right-CCn50hwC.js";import"./chunk-WWGJGFF6-DHQ5DN7o.js";import"./badge-Cx0Lnwzt.js";import"./cn-M6QGW1UD.js";import"./Indicator-DQ5ca-Ri.js";import"./Button-BWfApVVf.js";import"./loader-circle-BKrlqUpd.js";const{expect:a,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:o}){return t.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?t.jsx(h,{formulaId:r||null}):e==="inline"?t.jsxs("p",{children:["Compare against"," ",t.jsx(v,{formulaId:r||null,formulaName:o}),"."]}):t.jsx(f,{formulaId:r||null,formulaName:o,children:t.jsx(b,{children:"Open recipe preview"})})})}const pr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:w()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

### API and states
formulaId is a string or null; null gives details-unavailable content without a request. formulaName names the dialog and mention. Dialog children must accept the shared DialogTrigger asChild props. Ready, pending, empty and error examples use actual responses; the processing example contains a mixing step. Open recipe links to the source's existing \`/formulas/{id}\` route in a new tab. No recipe is saved or applied.

### Accessibility and host obligations
The inline button is named by the recipe, the modal is titled and scroll capped, and the shared Base UI dialog adapter owns Escape/focus return. Keep ingredients and processing details read-only. Yield/cost values are explicit finite sample responses, not client-calculated authoritative results. Keyboard and click dismissal are exercised; server calculations and browser downloading remain integration responsibilities.`}}}},s={},p={play:async({canvasElement:e})=>{const r=i(e).getByRole("button",{name:"@Oat cocoa drink"});await a(r).toHaveAttribute("data-variant","secondary"),r.focus(),await y.keyboard("{Enter}");const o=i(await i(document.body).findByRole("dialog"));await a(await o.findByText("Oat flour")).toBeVisible(),await a(await o.findByText("Mix beverage")).toBeVisible(),await y.keyboard("{Escape}"),await a(i(document.body).queryByRole("dialog")).not.toBeInTheDocument(),await a(r).toHaveFocus()}},m={args:{surface:"preview"},play:async({canvasElement:e})=>{await a(await i(e).findByText("Mix beverage")).toBeVisible()}},c={args:{surface:"preview"},parameters:{msw:{handlers:w("loading")}}},l={args:{surface:"preview"},parameters:{msw:{handlers:w("error")}},play:async({canvasElement:e})=>{await a(await i(e).findByText("Local recipe preview unavailable")).toBeVisible()}},d={args:{surface:"preview"},parameters:{msw:{handlers:w("empty")}}},u={args:{surface:"preview",formulaId:""}},g={args:{surface:"dialog"},parameters:{docs:{description:{story:"Trigger → titled modal → formula details → initial ingredients → processing steps → source-recipe link. Open the real modal to inspect its sections."}}}},n={args:{surface:"preview"}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const mention = within(canvasElement).getByRole("button", {
      name: "@Oat cocoa drink"
    });
    await expect(mention).toHaveAttribute("data-variant", "secondary");
    mention.focus();
    await userEvent.keyboard("{Enter}");
    const dialog = within(await within(document.body).findByRole("dialog"));
    await expect(await dialog.findByText("Oat flour")).toBeVisible();
    await expect(await dialog.findByText("Mix beverage")).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await expect(within(document.body).queryByRole("dialog")).not.toBeInTheDocument();
    await expect(mention).toHaveFocus();
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(await within(canvasElement).findByText("Mix beverage")).toBeVisible();
  }
}`,...m.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  parameters: {
    msw: {
      handlers: recipePreviewHandlers("loading")
    }
  }
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  parameters: {
    msw: {
      handlers: recipePreviewHandlers("error")
    }
  },
  play: async ({
    canvasElement
  }) => {
    await expect(await within(canvasElement).findByText("Local recipe preview unavailable")).toBeVisible();
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  parameters: {
    msw: {
      handlers: recipePreviewHandlers("empty")
    }
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview",
    formulaId: ""
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "dialog"
  },
  parameters: {
    docs: {
      description: {
        story: "Trigger → titled modal → formula details → initial ingredients → processing steps → source-recipe link. Open the real modal to inspect its sections."
      }
    }
  }
}`,...g.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  }
}`,...n.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...n.parameters?.docs?.description}}};const mr=["Playground","OpenMention","Processing","Loading","Error","Empty","NoIdentifier","Anatomy","AnatomyPreview"];export{g as Anatomy,n as AnatomyPreview,d as Empty,l as Error,c as Loading,u as NoIdentifier,p as OpenMention,s as Playground,m as Processing,mr as __namedExportsOrder,pr as default};
