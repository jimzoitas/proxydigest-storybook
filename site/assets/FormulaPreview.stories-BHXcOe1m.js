import{j as t}from"./iframe-kaZhZ5kv.js";import{r as w}from"./ai-output-CflOHaXI.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-BghM1GpA.js";import{B as b}from"./button-CXRTHBaG.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-7UdgFK5K.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-tdQ1Kbqm.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-Viuh4OKu.js";import"./overlay-events-uTTJX4RI.js";import"./as-child-button-BpnISe3u.js";import"./AlertDialogTrigger-nB6VAdmP.js";import"./DialogTrigger-Ct89GeXU.js";import"./useIsoLayoutEffect-0aoN1t2m.js";import"./useRenderElement-CSKvWshP.js";import"./useOpenInteractionType-ClX69CMY.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-B_Q0RS63.js";import"./useOnMount-D5XuR2U_.js";import"./useAnimationFrame-DQgg7rGz.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-Cmes05aP.js";import"./index-BlLHzIUY.js";import"./index-DY7IXam_.js";import"./reason-parts-Cm2WIaOq.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-B0dbtYlY.js";import"./with-selector-DAT0GCuc.js";import"./useValueAsRef-BA5wy_DM.js";import"./FloatingRootStore-BeKZlcvr.js";import"./useOpenChangeComplete-CZ6CLb8K.js";import"./useTransitionStatus-C45S3bye.js";import"./useValueChanged-CNQ9MUsP.js";import"./store-D0kUV3qM.js";import"./useButton-YAJ49N8-.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DrzR6nNk.js";import"./composite-DrRmP47D.js";import"./inertValue-BadOCdgS.js";import"./usePopupHandleStore-Q633bILy.js";import"./DialogRoot-CwOb-BQf.js";import"./x-ObXBXy1s.js";import"./createLucideIcon-DVygHP9j.js";import"./badge-CSYq-cnb.js";import"./index-B8k91cqS.js";import"./helpers-ldxxIgpP.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./useTranslation-FfabEu5S.js";import"./accordion-D23Udlj8.js";import"./accordion-Bb9uSI1e.js";import"./slot-7rVgp6SF.js";import"./useRender-B8p5yt7V.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-DAvQTgmR.js";import"./useControlled-rBQP8T81.js";import"./CompositeList-BDtKgTYV.js";import"./useCompositeListItem-zVU09y-E.js";import"./useCollapsiblePanel-YICf2lZe.js";import"./chevron-down-BfdS_nPo.js";import"./skeleton-BHB1jKsa.js";import"./use-api-Cn-MASLD.js";import"./store-ksl8aIou.js";import"./index-BQtWxsvZ.js";import"./enums-DjhNK7YH.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BoRdlVKP.js";import"./scale-CU9t8g65.js";import"./flask-conical-Cu8i8YQv.js";import"./square-pen-BlSH439a.js";import"./index-BBCLJzRg.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./jsonApiHandler-U3AQjksG.js";import"./request-DM_7DLj7.js";import"./trackPosthogEvent-DQ6WfkVZ.js";import"./package-x-aEbtbOV9.js";import"./arrow-up-right-DJ_L3NdD.js";import"./chunk-WWGJGFF6-BUQDtc8I.js";import"./badge-5SB-Q5PB.js";import"./cn-M6QGW1UD.js";import"./Indicator-7EM43Z88.js";import"./Button-tIgOVh7Q.js";import"./loader-circle-DvzZ7tVK.js";const{expect:a,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:o}){return t.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?t.jsx(h,{formulaId:r||null}):e==="inline"?t.jsxs("p",{children:["Compare against"," ",t.jsx(v,{formulaId:r||null,formulaName:o}),"."]}):t.jsx(f,{formulaId:r||null,formulaName:o,children:t.jsx(b,{children:"Open recipe preview"})})})}const sr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:w()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
