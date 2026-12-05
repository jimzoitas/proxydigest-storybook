import{j as a}from"./iframe-xI1j1b_o.js";import{r as g}from"./ai-output-MKqVLW-J.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-CF60EbDa.js";import{B as b}from"./button-gR5NpjCN.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-CWlmpqt2.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-DCZPdV4s.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CoUIlGIL.js";import"./overlay-events-CyiZ2Vt-.js";import"./as-child-button-B5utjE5g.js";import"./AlertDialogTrigger-7IwIJhtu.js";import"./DialogTrigger-Dg2uHStL.js";import"./useIsoLayoutEffect--llidEPv.js";import"./useRenderElement-CGWbO3nQ.js";import"./useOpenInteractionType-fw1fbTgQ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-CCt-75gP.js";import"./useOnMount-CJnAtO0A.js";import"./useAnimationFrame-Dgu5lIiX.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-B0BLWKip.js";import"./index-DClYGCIA.js";import"./index-q7ieZRKB.js";import"./reason-parts-Bf5OmBST.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CKlxDZio.js";import"./with-selector-Cj9_bQIR.js";import"./useValueAsRef-DPDjY2EL.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-B1draC7u.js";import"./useOpenChangeComplete-GVXJCAxk.js";import"./useTransitionStatus-DCWLHRB3.js";import"./useValueChanged-Dvob7QDw.js";import"./store-B7AVgYML.js";import"./useButton-BR1NpAqu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DNZWnl3d.js";import"./composite-DrRmP47D.js";import"./inertValue-yuipz2q_.js";import"./usePopupHandleStore-D7MSgakH.js";import"./DialogRoot-WNS_rvuN.js";import"./x-BN_mLjjc.js";import"./createLucideIcon-ChcMI6cU.js";import"./badge-Tr-gZO-o.js";import"./index-B8k91cqS.js";import"./helpers-L5dlS-8B.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./useTranslation-1H2542FT.js";import"./accordion-CgsIVCeV.js";import"./accordion-BBi_yEWr.js";import"./slot-D77Wndzu.js";import"./useRender-Cy_roN-4.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-BhLg3LBt.js";import"./useControlled-4Tn3WFic.js";import"./CompositeList-VrWvPl0w.js";import"./useCompositeListItem-BUTpsDed.js";import"./useCollapsiblePanel-BkCw3E7x.js";import"./chevron-down-bytopGhV.js";import"./skeleton-Byusbs5g.js";import"./use-api-C2w5AaaC.js";import"./store-BoIttukP.js";import"./index-BQtWxsvZ.js";import"./enums-C60ns-Lf.js";import"./schemas-CZ5Z7o0w.js";import"./scale-DkUxtlte.js";import"./flask-conical-CjmMRtxX.js";import"./square-pen-DujpkwPi.js";import"./index-CVE8-Dw1.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./jsonApiHandler-Cjx5kU8R.js";import"./request-C0hp_DNw.js";import"./trackPosthogEvent-Cu4R-4TY.js";import"./package-x-Bgv0kZut.js";import"./arrow-up-right-BA5SUJ1n.js";import"./chunk-WWGJGFF6-CUci0cfS.js";import"./Indicator-zjvEVUML.js";import"./Button-B45jDJ-7.js";import"./loader-circle-YX282nRj.js";const{expect:o,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:w}){return a.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?a.jsx(h,{formulaId:r||null}):e==="inline"?a.jsxs("p",{children:["Compare against"," ",a.jsx(v,{formulaId:r||null,formulaName:w}),"."]}):a.jsx(f,{formulaId:r||null,formulaName:w,children:a.jsx(b,{children:"Open recipe preview"})})})}const tr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:g()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
}`,...t.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...t.parameters?.docs?.description}}};const or=["Playground","OpenMention","Processing","Loading","Error","Empty","NoIdentifier","Anatomy","AnatomyPreview"];export{u as Anatomy,t as AnatomyPreview,l as Empty,c as Error,m as Loading,d as NoIdentifier,s as OpenMention,n as Playground,p as Processing,or as __namedExportsOrder,tr as default};
