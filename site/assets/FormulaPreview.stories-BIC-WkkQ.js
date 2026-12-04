import{j as a}from"./iframe-Drn7hyHy.js";import{r as g}from"./ai-output-jlI3zC-Z.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-DOSxtE86.js";import{B as b}from"./button-BE1htXVo.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-DltixihW.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-BB9Rc9CJ.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-D1NPDDLJ.js";import"./overlay-events-CYr_3mVn.js";import"./as-child-button-D4T9mz-I.js";import"./AlertDialogTrigger-BsajTYrI.js";import"./DialogTrigger-CcseAptr.js";import"./useIsoLayoutEffect-BxfORxBT.js";import"./useRenderElement-Bg0k3Fo8.js";import"./useOpenInteractionType-CkuY8Etk.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DllDLusv.js";import"./useOnMount-B0erdX5F.js";import"./useAnimationFrame-DjvwBZtr.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-C9CS-M-B.js";import"./index-B5tH0gcg.js";import"./index-DnZfYlZZ.js";import"./reason-parts-C2xs1faM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DWSxy1h6.js";import"./with-selector--Ab7C_OP.js";import"./useValueAsRef-BeL2Wele.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DL_sGpmT.js";import"./useOpenChangeComplete-DX24TP8j.js";import"./useTransitionStatus-eNBFq3yi.js";import"./useValueChanged-CGqJW5GD.js";import"./store-NsX_HItp.js";import"./useButton-DlXV7hyX.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BsoioPR9.js";import"./composite-DrRmP47D.js";import"./inertValue-B_C88sW4.js";import"./usePopupHandleStore-DAlqlCQl.js";import"./DialogRoot-Dni5k7Wb.js";import"./x-DrQDScSi.js";import"./createLucideIcon-pBB3pTSO.js";import"./badge-S_SPWSbJ.js";import"./index-B8k91cqS.js";import"./helpers-CREfG-7K.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./useTranslation-CVussIuC.js";import"./accordion-BGnhKGyR.js";import"./accordion-Dghr7x8i.js";import"./slot-C2We7RL-.js";import"./useRender-B4gyvpTx.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-DqwrMB5d.js";import"./useControlled-BHwh2lf9.js";import"./CompositeList-BPsyYtCC.js";import"./useCompositeListItem-DvsS0Gk2.js";import"./useCollapsiblePanel-D2HD14aw.js";import"./chevron-down-e6b0yNOH.js";import"./skeleton-CIchFtzr.js";import"./use-api-O-6--ChL.js";import"./store-C6eoqdsJ.js";import"./index-BQtWxsvZ.js";import"./enums-BdXTf1qj.js";import"./schemas-CZ5Z7o0w.js";import"./scale-CETG08U9.js";import"./flask-conical-DEiJivCa.js";import"./square-pen-BzQZ-PsU.js";import"./index-DVYT_vES.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./jsonApiHandler-DWSFLQxr.js";import"./request-C8P1sPNK.js";import"./trackPosthogEvent-Dvv_Bnzm.js";import"./package-x-CtRVoJNh.js";import"./arrow-up-right-B3yIRkDE.js";import"./chunk-WWGJGFF6-D_6unQxk.js";import"./Indicator-DvZQM9Al.js";import"./Button-BMkS5wRI.js";import"./loader-circle-BqnJySvv.js";const{expect:o,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:w}){return a.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?a.jsx(h,{formulaId:r||null}):e==="inline"?a.jsxs("p",{children:["Compare against"," ",a.jsx(v,{formulaId:r||null,formulaName:w}),"."]}):a.jsx(f,{formulaId:r||null,formulaName:w,children:a.jsx(b,{children:"Open recipe preview"})})})}const tr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:g()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
