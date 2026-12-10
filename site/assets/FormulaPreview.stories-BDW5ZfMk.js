import{j as a}from"./iframe-5IYIHtNU.js";import{r as g}from"./ai-output-Bk-jKn_h.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-CVc_fA3s.js";import{B as b}from"./button-CJxfPcnc.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-BQnq41AS.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-B-3HH4WO.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-LIS0Q7T1.js";import"./overlay-events-CfBfE_sY.js";import"./as-child-button-BesUrLVe.js";import"./AlertDialogTrigger-DNn1lZI3.js";import"./DialogTrigger-BUm9atcv.js";import"./useIsoLayoutEffect-CX8mjKUd.js";import"./useRenderElement-C-dllOPF.js";import"./useOpenInteractionType-CIXqar07.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-eEcWc5Tu.js";import"./useOnMount-BTNjBBHR.js";import"./useAnimationFrame-QpD_WMCt.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-CfoSCCcH.js";import"./index-BXbg8b4M.js";import"./index-Vpo3tMQB.js";import"./reason-parts-EkVY7cXm.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-D3cncxMi.js";import"./with-selector-Dvjg9qvS.js";import"./useValueAsRef-7m00vDeO.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-D_Rm1To1.js";import"./useOpenChangeComplete-D9EMEy8Y.js";import"./useTransitionStatus-CV_rUu7j.js";import"./useValueChanged-DMSoerqt.js";import"./store-CnHKYqFE.js";import"./useButton-DOJY57Jv.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-Bv8Qdtrh.js";import"./composite-DrRmP47D.js";import"./inertValue-CskU5aEM.js";import"./usePopupHandleStore-DK5uOq25.js";import"./DialogRoot-CTPmSDAw.js";import"./x-D-u_1Q_a.js";import"./createLucideIcon-t7kCE7r_.js";import"./badge-BGq5n4xw.js";import"./index-B8k91cqS.js";import"./helpers-BLEINTZ8.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./useTranslation-DFyiy7od.js";import"./accordion-DlxGdjNO.js";import"./accordion-BnzFZHy-.js";import"./slot-DaCJbMgb.js";import"./useRender-AcY_QFhU.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-DF2QygT8.js";import"./useControlled-CmBIKPYi.js";import"./CompositeList-DH-t8RDt.js";import"./useCompositeListItem-Cktf4lbL.js";import"./useCollapsiblePanel-C8JlJBoT.js";import"./chevron-down-CyRV678C.js";import"./skeleton-B9AVKLpx.js";import"./use-api-CpiLuXpw.js";import"./store-BQUxdngL.js";import"./index-BQtWxsvZ.js";import"./enums-DmTBFHxm.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DHlJRT81.js";import"./scale-B_BjfhEa.js";import"./flask-conical-BszrJyCj.js";import"./square-pen-C922n1x9.js";import"./index-kQJUibmS.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./jsonApiHandler-BGl9gA8I.js";import"./request-CAlojopf.js";import"./trackPosthogEvent-BZ4AdiZ9.js";import"./package-x-rzEfqNoD.js";import"./arrow-up-right-xKZLoL9a.js";import"./chunk-WWGJGFF6-BgHpiCf2.js";import"./Indicator-ClBpBjzM.js";import"./Button-C-4AC3yG.js";import"./loader-circle-CyxEi9BL.js";const{expect:o,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:w}){return a.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?a.jsx(h,{formulaId:r||null}):e==="inline"?a.jsxs("p",{children:["Compare against"," ",a.jsx(v,{formulaId:r||null,formulaName:w}),"."]}):a.jsx(f,{formulaId:r||null,formulaName:w,children:a.jsx(b,{children:"Open recipe preview"})})})}const nr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:g()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

### API and states
formulaId is a string or null; null gives details-unavailable content without a request. formulaName names the dialog and mention. Dialog children must accept the shared DialogTrigger asChild props. Ready, pending, empty and error examples use actual responses; the processing example contains a mixing step. Open recipe links to the source's existing \`/formulas/{id}\` route in a new tab. No recipe is saved or applied.

### Accessibility and host obligations
The inline button is named by the recipe, the modal is titled and scroll capped, and the shared Base UI dialog adapter owns Escape/focus return. Keep ingredients and processing details read-only. Yield/cost values are explicit finite sample responses, not client-calculated authoritative results. Keyboard and click dismissal are exercised; server calculations and browser downloading remain integration responsibilities.`}}}},n={},s={play:async({canvasElement:e})=>{await y.click(i(e).getByRole("button",{name:"@Oat cocoa drink"}));const r=i(await i(document.body).findByRole("dialog"));await o(await r.findByText("Oat flour")).toBeVisible(),await o(await r.findByText("Mix beverage")).toBeVisible(),await y.keyboard("{Escape}"),await o(i(document.body).queryByRole("dialog")).not.toBeInTheDocument()}},p={args:{surface:"preview"},play:async({canvasElement:e})=>{await o(await i(e).findByText("Mix beverage")).toBeVisible()}},m={args:{surface:"preview"},parameters:{msw:{handlers:g("loading")}}},c={args:{surface:"preview"},parameters:{msw:{handlers:g("error")}},play:async({canvasElement:e})=>{await o(await i(e).findByText("Local recipe preview unavailable")).toBeVisible()}},l={args:{surface:"preview"},parameters:{msw:{handlers:g("empty")}}},d={args:{surface:"preview",formulaId:""}},u={args:{surface:"dialog"},parameters:{docs:{description:{story:"Trigger → titled modal → formula details → initial ingredients → processing steps → source-recipe link. Open the real modal to inspect its sections."}}}},t={args:{surface:"preview"}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: "@Oat cocoa drink"
    }));
    const dialog = within(await within(document.body).findByRole("dialog"));
    await expect(await dialog.findByText("Oat flour")).toBeVisible();
    await expect(await dialog.findByText("Mix beverage")).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await expect(within(document.body).queryByRole("dialog")).not.toBeInTheDocument();
  }
}`,...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(await within(canvasElement).findByText("Mix beverage")).toBeVisible();
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  parameters: {
    msw: {
      handlers: recipePreviewHandlers("loading")
    }
  }
}`,...m.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  parameters: {
    msw: {
      handlers: recipePreviewHandlers("empty")
    }
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview",
    formulaId: ""
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  }
}`,...t.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...t.parameters?.docs?.description}}};const sr=["Playground","OpenMention","Processing","Loading","Error","Empty","NoIdentifier","Anatomy","AnatomyPreview"];export{u as Anatomy,t as AnatomyPreview,l as Empty,c as Error,m as Loading,d as NoIdentifier,s as OpenMention,n as Playground,p as Processing,sr as __namedExportsOrder,nr as default};
