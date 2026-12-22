import{j as t}from"./iframe-jmFQHutx.js";import{r as w}from"./ai-output-D-lIbgIK.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-Bc4uYlC5.js";import{B as b}from"./button-B3V__4e4.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-Dh5TqUgp.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-DeH0EMdd.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BrDDhdM6.js";import"./overlay-events-B-AZ1aSp.js";import"./as-child-button-BNRd0ZkX.js";import"./AlertDialogTrigger-BGolImG_.js";import"./DialogTrigger-C9_VCHJd.js";import"./useIsoLayoutEffect-DxMMwgsQ.js";import"./useRenderElement-CODTPGFq.js";import"./useOpenInteractionType-D9L-CpfJ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-uj98EjGm.js";import"./useOnMount-BVhOm4G9.js";import"./useAnimationFrame-B0kBdADZ.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-aMHUcP0b.js";import"./index-UvRuwxXL.js";import"./index-0BKDRGN-.js";import"./reason-parts-C4xdeIMg.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CNq6Nyv2.js";import"./with-selector-CV_3rQAX.js";import"./useValueAsRef-_g8ywxdU.js";import"./FloatingRootStore-2MDOTQOu.js";import"./useOpenChangeComplete-anrUjw-F.js";import"./useTransitionStatus-D-d_mqDE.js";import"./useValueChanged-MlLv9_v_.js";import"./store-f1GVzL2E.js";import"./useButton-CKbX4LAa.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-UPVEREkw.js";import"./composite-DrRmP47D.js";import"./inertValue-D13Impme.js";import"./usePopupHandleStore-fCalczXA.js";import"./DialogRoot-BZf7Zh4j.js";import"./x-CYwVcXBG.js";import"./createLucideIcon-BLXKHNAn.js";import"./badge-DiLNYXh9.js";import"./index-B8k91cqS.js";import"./helpers-Cj2mlWTH.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./useTranslation-BHVtm6mE.js";import"./accordion-BwGWdkJO.js";import"./accordion-CYnHPNoK.js";import"./slot-BvoIJTwq.js";import"./useRender-D0-s_E1H.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-Dmqfa7S_.js";import"./useControlled-BkHtcEU_.js";import"./CompositeList-DDOLSJx2.js";import"./useCompositeListItem-BnOp8J4K.js";import"./useCollapsiblePanel-Bo9LB2rC.js";import"./chevron-down-BzDg-wOm.js";import"./skeleton-Cc699-nl.js";import"./use-api-mc5aGEHW.js";import"./store-BBirmSLB.js";import"./index-BQtWxsvZ.js";import"./enums-DEGGhpcd.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-C1wir0by.js";import"./scale-DrxDIIt9.js";import"./flask-conical-rxRoAVWX.js";import"./square-pen-BTljlw6n.js";import"./index-nrbeYcj0.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./jsonApiHandler-BRLLfoSa.js";import"./request-BBOmETD3.js";import"./trackPosthogEvent-DKwC-uNl.js";import"./package-x-Cl20wu3A.js";import"./arrow-up-right-d2V9mrzx.js";import"./chunk-WWGJGFF6-Drpp4rxR.js";import"./badge-BMGUJMmk.js";import"./cn-M6QGW1UD.js";import"./Indicator-DrrqATtU.js";import"./Button-xtY320Sr.js";import"./loader-circle-BQmadGm3.js";const{expect:a,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:o}){return t.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?t.jsx(h,{formulaId:r||null}):e==="inline"?t.jsxs("p",{children:["Compare against"," ",t.jsx(v,{formulaId:r||null,formulaName:o}),"."]}):t.jsx(f,{formulaId:r||null,formulaName:o,children:t.jsx(b,{children:"Open recipe preview"})})})}const sr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:w()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
