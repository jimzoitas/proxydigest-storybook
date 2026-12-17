import{j as t}from"./iframe-BD2waNhn.js";import{r as w}from"./ai-output-SSqK1-jB.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-A_ZeNtk9.js";import{B as b}from"./button-sQvSCoI3.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-Ceyds8jI.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-CyiRYD6_.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CQgw4HwT.js";import"./overlay-events-CX-2YK8d.js";import"./as-child-button-D-I2Jm2X.js";import"./AlertDialogTrigger-BbC-fraA.js";import"./DialogTrigger-D6B6ooNG.js";import"./useIsoLayoutEffect-C9C7UpMD.js";import"./useRenderElement--alhCZoI.js";import"./useOpenInteractionType-Be2FyD-c.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-BD5VG56h.js";import"./useOnMount-iKa73IdU.js";import"./useAnimationFrame-wXGdSPdm.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-Ct5ltOk5.js";import"./index-B-BrVufA.js";import"./index-2jjsVgm-.js";import"./reason-parts-3SJbOl0o.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CEcGk5rx.js";import"./with-selector-CcFHducS.js";import"./useValueAsRef-Bfi5QjcZ.js";import"./FloatingRootStore-CShdPg6L.js";import"./useOpenChangeComplete-BtHbyXY6.js";import"./useTransitionStatus-BaSC4M8s.js";import"./useValueChanged-DRBKmUq5.js";import"./store-8KTvJWRm.js";import"./useButton-PN3D1Buh.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DTlDAW_s.js";import"./composite-DrRmP47D.js";import"./inertValue-D1df8QvR.js";import"./usePopupHandleStore-C-t9O60c.js";import"./DialogRoot-BeGWJBBU.js";import"./x-BJE2l3q8.js";import"./createLucideIcon-PwXM0laG.js";import"./badge-BZCY1WC2.js";import"./index-B8k91cqS.js";import"./helpers-CGoQXMw2.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./useTranslation-BVTegaNH.js";import"./accordion-CWXx-ji6.js";import"./accordion-CXldEfwP.js";import"./slot-DXtHpjSk.js";import"./useRender-d2jbbT91.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-CKAytc-I.js";import"./useControlled-R0PMheR6.js";import"./CompositeList-B_Jnmj1X.js";import"./useCompositeListItem-DQ3Mgrut.js";import"./useCollapsiblePanel-BsqT6db7.js";import"./chevron-down-D_vV7Yo2.js";import"./skeleton-Dv3tIHYC.js";import"./use-api-is6cqA9L.js";import"./store-BPX0w-GB.js";import"./index-BQtWxsvZ.js";import"./enums-D777qOpF.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DLIQCZEP.js";import"./scale-CEhOHa77.js";import"./flask-conical-D9Ezf3_g.js";import"./square-pen-CRf0VQTF.js";import"./index-CGAB7y6T.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./jsonApiHandler-BbWCySvu.js";import"./request-DT6DKiht.js";import"./trackPosthogEvent-CufdeiLV.js";import"./package-x-CqOGM-mx.js";import"./arrow-up-right-DXoH-TMg.js";import"./chunk-WWGJGFF6-C7d-smGU.js";import"./badge-BsfAksJi.js";import"./cn-M6QGW1UD.js";import"./Indicator-BB8yPyNY.js";import"./Button-ChaSppOF.js";import"./loader-circle-Ds-LCrPr.js";const{expect:a,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:o}){return t.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?t.jsx(h,{formulaId:r||null}):e==="inline"?t.jsxs("p",{children:["Compare against"," ",t.jsx(v,{formulaId:r||null,formulaName:o}),"."]}):t.jsx(f,{formulaId:r||null,formulaName:o,children:t.jsx(b,{children:"Open recipe preview"})})})}const sr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:w()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
