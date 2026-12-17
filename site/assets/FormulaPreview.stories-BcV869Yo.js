import{j as t}from"./iframe-tkSE8R2S.js";import{r as w}from"./ai-output-B2Rb1Jj3.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-BrUau-ca.js";import{B as b}from"./button-b82124hy.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-GhT8_Bte.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-BY5H5RGU.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DaMZnPXl.js";import"./overlay-events-Bwpt18Vd.js";import"./as-child-button-B62RQuji.js";import"./AlertDialogTrigger-CIu34a8f.js";import"./DialogTrigger-BthkXgpb.js";import"./useIsoLayoutEffect-2lx47PWU.js";import"./useRenderElement-BmzAvjTt.js";import"./useOpenInteractionType-TWdx80wI.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-ClEssGrW.js";import"./useOnMount-aVdxNjhU.js";import"./useAnimationFrame-lWsQjhJJ.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-5DUlWmgW.js";import"./index-J3pbaz_4.js";import"./index-Bi3LR-Xh.js";import"./reason-parts-CDEVYBDw.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-iTkmfoEE.js";import"./with-selector-BWy4DM2b.js";import"./useValueAsRef-BWTBGuur.js";import"./FloatingRootStore-Cf9vtH4k.js";import"./useOpenChangeComplete-BKqPLO7I.js";import"./useTransitionStatus-DqNNCkYo.js";import"./useValueChanged-DlU8on5t.js";import"./store-C3pMpe-n.js";import"./useButton-Co16DyAs.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-B1vqLJrY.js";import"./composite-DrRmP47D.js";import"./inertValue-P89GhFlI.js";import"./usePopupHandleStore-BwG6kJlt.js";import"./DialogRoot-CA-QcoCq.js";import"./x-3ak13Jp0.js";import"./createLucideIcon-CQ4B5uoQ.js";import"./badge-8sqbCFcR.js";import"./index-B8k91cqS.js";import"./helpers-9n1qiuPs.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./useTranslation-ia2Yn8n1.js";import"./accordion-B_EGVKy7.js";import"./accordion-BtQVhfpQ.js";import"./slot-fVwPqY38.js";import"./useRender-CxPiDVZx.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-CtZ06C6D.js";import"./useControlled-D3Q0lFcc.js";import"./CompositeList-B0yUgCHw.js";import"./useCompositeListItem-BfuhGRNU.js";import"./useCollapsiblePanel-BgV02Dny.js";import"./chevron-down-Clp7ViV2.js";import"./skeleton-D12XlOQw.js";import"./use-api-CoSzjEBT.js";import"./store-CiMDwnY1.js";import"./index-BQtWxsvZ.js";import"./enums-BYPXasv7.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-D2kC5JIm.js";import"./scale-DzXdxqN4.js";import"./flask-conical-CONaAtcf.js";import"./square-pen-BCCJLt1h.js";import"./index-DLivtUze.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./jsonApiHandler-D9HiuljD.js";import"./request-BDHTDtND.js";import"./trackPosthogEvent-OoAsT3G2.js";import"./package-x-CVOYH0gZ.js";import"./arrow-up-right-CgZ69dZO.js";import"./chunk-WWGJGFF6-BNr5xBxy.js";import"./badge-BsM2F1S1.js";import"./cn-M6QGW1UD.js";import"./Indicator-CaQgM_D3.js";import"./Button-BNZ5ugdf.js";import"./loader-circle-xu53VoxH.js";const{expect:a,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:o}){return t.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?t.jsx(h,{formulaId:r||null}):e==="inline"?t.jsxs("p",{children:["Compare against"," ",t.jsx(v,{formulaId:r||null,formulaName:o}),"."]}):t.jsx(f,{formulaId:r||null,formulaName:o,children:t.jsx(b,{children:"Open recipe preview"})})})}const sr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:w()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
}`,...n.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...n.parameters?.docs?.description}}};const pr=["Playground","OpenMention","Processing","Loading","Error","Empty","NoIdentifier","Anatomy","AnatomyPreview"];export{g as Anatomy,n as AnatomyPreview,d as Empty,l as Error,c as Loading,u as NoIdentifier,p as OpenMention,s as Playground,m as Processing,pr as __namedExportsOrder,sr as default};
