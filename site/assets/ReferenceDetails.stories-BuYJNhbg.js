import{h as R,H as s,au as M,r as k,j as r}from"./iframe-CNrmOxUU.js";import{B as V}from"./button-DCLvV-6D.js";import{S as F,H as q,D as W}from"./apiUrl-BfsqMGkV.js";import{S as P,I as _}from"./InstructionDetailDialog-BE8xJOHp.js";import{AttachmentPreviewDialog as C}from"./AttachmentPreviewDialog-DIzsICzA.js";import{d as A}from"./delay-D55MuHbg.js";import"./preload-helper-PPVm8Dsz.js";import"./Indicator-Dxr9oOG7.js";import"./loader-circle-CY8Ux3nL.js";import"./composed-surface-BQRNzjQl.js";import"./dialog-C48ISP_I.js";import"./overlay-dialog-D9Z2ASxw.js";import"./composed-typography-C4xms17p.js";import"./use-api-D7M6FYpK.js";import"./jsonApiHandler-BmUvddsL.js";import"./request-DvIYqf0n.js";import"./trackPosthogEvent-HA0W5N2Y.js";import"./helpers-16syScBr.js";import"./featureFlags-R30pJjMx.js";import"./intensityLabel-DMPld_sc.js";import"./wrench-CB8MQbdB.js";import"./star-Bsef6Oqr.js";import"./chart-column-Md4F_qor.js";import"./file-text-D-Ruufyw.js";import"./target-f9qGZ04G.js";import"./pencil-DLqHuHs2.js";import"./input-D0WTQGcE.js";import"./textarea-autosize-BV8DhE-B.js";import"./index-eDa5xww3.js";import"./promptInstructionsSchema-CRpjDP0r.js";import"./book-Dckz-iXF.js";import"./use-document-preview-kNu0tgJF.js";import"./DocumentTypeBadge-DLKaBa2d.js";import"./truncated-markdown-CbnqJKxd.js";import"./encodeBlobUrl-FLx_wV7M.js";import"./markdown-segments-gvqXYn8b.js";import"./markdown-table-DfmOIxjA.js";import"./table-cell-sizing-B7QlU_V8.js";import"./chevrons-right-Bv3svTXo.js";import"./chevron-left-Bz-2x9ti.js";import"./chevron-right-DuVoHRiK.js";import"./index-5Cp2-Mrc.js";import"./index-D-ztsl9H.js";import"./index-7uQWGp9i.js";import"./index-8G61PpGJ.js";import"./external-link-DD_s5rHu.js";import"./restApiClient-BzgXvnHL.js";import"./isObject-DVTTJpIa.js";const{expect:c,fn:J,userEvent:n,within:o}=__STORYBOOK_MODULE_TEST__,j="https://storybook.invalid/reference-details.md",i=(e="ready")=>[...[F,q].map(t=>R.get(`${t}/:id`,async()=>(e==="loading"&&await A("infinite"),e==="error"?s.json({errors:[{status:"503",detail:"Local specification unavailable"}]},{status:503}):s.json({data:M("specification_formula","991",e==="empty"?{name:"Oat drink target"}:{name:"Oat drink target",description:"Smooth oat beverage with a clean finish.",ingredients_min:2,ingredients_max:8,production_scale:"pilot"})})))),R.get(`${W}/:id/download-token`,async()=>(e==="loading"&&await A("infinite"),e==="error"?s.json({detail:"Local attachment unavailable"},{status:503}):s.json({download_url:j,expires_at:"2099-01-01T00:00:00Z"}))),R.get(j,()=>s.text(`# Ingredient specification

Oat flour, pilot batch.

- Store in a dry place.
- Contains oats.`))];function $({initialOpen:e=!1,reference:t,editable:p,off:T,rejectSave:D,onEdit:U}){const[I,d]=k.useState(e),[H,L]=k.useState({title:"Metric units",instruction:"Always answer in metric units.",entryType:"rule"}),N=B=>(U(B),D?Promise.resolve(!1):(L(B),Promise.resolve(!0)));return r.jsxs("div",{className:"pf-story-ai-assistant-reference-details-frame",children:[r.jsx(V,{onClick:()=>d(!0),children:"Open reference"}),r.jsx("p",{children:"Only local fixture state changes; no record is persisted."}),t==="instruction"&&r.jsx(_,{open:I,onOpenChange:d,name:"Metric units",badgeLabel:"Project",badgeClassName:"pf-story-ai-assistant-reference-details-trigger",isInEffect:!T,...H,entryTypes:["rule","context"],onSave:p?N:void 0}),t==="specification"&&r.jsx(P,{open:I,onOpenChange:d,specificationId:991,context:"formula",specName:"Oat drink target",editTo:"/recipes/1042?tab=specification",isOff:T}),t==="attachment"&&r.jsx(C,{open:I,onOpenChange:d,documentId:81,fileName:"Ingredient specification",fileExtension:"md",contentType:"text/markdown"})]})}const Ve={title:"Patterns/ProxyAI/Reference detail dialogs",id:"patterns-ai-reference-detail-dialogs",component:$,subcomponents:{InstructionDetailDialog:_,SpecDetailDialog:P,AttachmentPreviewDialog:C},tags:["autodocs"],args:{reference:"instruction",editable:!0,off:!1,rejectSave:!1,onEdit:J()},argTypes:{reference:{control:"inline-radio",options:["instruction","specification","attachment"]},editable:{control:"boolean"},off:{control:"boolean"},rejectSave:{control:"boolean"},onEdit:{control:!1}},parameters:{msw:{handlers:i()},docs:{description:{component:`Instruction, target specification and attachment details are distinct real dialog implementations grouped by the reference-inspection task. Select the source and open it; the controls affect only supported contracts. Instructions have editable/off states. Specification readiness comes from the JSON:API endpoint selected by formula/project context. Attachment preview requests a fresh live or snapshot download token, then uses the existing file-type renderer.

### API and ownership
InstructionDetailDialog owns its draft and saving lock, but onSave({title,instruction,entryType}) returns Promise<boolean> from the host. True exits editing; false keeps the draft and reports failure. This local adapter explicitly updates only fixture state. Without onSave the dialog is read-only or uses an optional editTo link. SpecDetailDialog receives specificationId, context, fallback specName and editTo; it loads the actual specification document. AttachmentPreviewDialog receives numeric documentId, optional snapshotId, fileName, extension and contentType. Its loader renews expiring URLs. No publishing, file deletion or real saving occurs here.

### Anatomy and accessibility
Each dialog has a named header, scrollable content and relevant footer actions. Preserve the shared Base UI dialog adapter's focus trapping and Escape, input/textarea names, draft validation and the source saving-dismiss lock. Source-specific pending, empty and error states are exposed as scenarios. The attachment fixture renders actual Markdown through a local intercepted URL; PDF embedding and external-tab delivery require browser/runtime integration.`}}}},l={args:{initialOpen:!0},parameters:{docs:{story:{inline:!1,height:560},description:{story:"The actual surface is open on initial render; no playback is required to see the component. Use the separate interaction examples to exercise opening and dismissal."}}},play:async()=>{await c(await o(document.body).findByRole("dialog")).toBeVisible()}},a=async({canvasElement:e})=>{await n.click(o(e).getByRole("button",{name:"Open reference"}))},m={play:async e=>{await a(e);const t=o(await o(document.body).findByRole("dialog"));await n.click(t.getByRole("button",{name:"Edit"}));const p=t.getByRole("textbox",{name:"Instruction text"});await n.clear(p),await n.type(p,"Use grams for mass."),await n.click(t.getByRole("button",{name:"Save"})),await c(e.args.onEdit).toHaveBeenCalledWith({title:"Metric units",instruction:"Use grams for mass.",entryType:"rule"}),await c(t.getByText("Use grams for mass.")).toBeVisible(),await n.keyboard("{Escape}")}},u={args:{editable:!1,off:!0},play:a},f={args:{rejectSave:!0}},g={args:{reference:"specification"},play:async e=>{await a(e),await c(await o(document.body).findByText("Smooth oat beverage with a clean finish.")).toBeVisible(),await n.keyboard("{Escape}")}},y={args:{reference:"specification"},parameters:{msw:{handlers:i("empty")}},play:a},h={args:{reference:"specification"},parameters:{msw:{handlers:i("loading")}},play:a},w={args:{reference:"specification"},parameters:{msw:{handlers:i("error")}},play:a},b={args:{reference:"attachment"},play:async e=>{await a(e),await c(await o(document.body).findByText("Oat flour, pilot batch.")).toBeVisible(),await n.keyboard("{Escape}")}},x={args:{reference:"attachment"},parameters:{msw:{handlers:i("error")}},play:a},S={args:{reference:"attachment"},parameters:{msw:{handlers:i("loading")}},play:a},v={parameters:{docs:{description:{story:"Open the real instruction dialog: title and level/type badges, content or editing fields, then action footer. The source selector switches to the distinct target-spec and document-preview anatomies."}}}},E={args:{initialOpen:!0,reference:"instruction"}},O={args:{initialOpen:!0,reference:"specification"}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    initialOpen: true
  },
  parameters: {
    docs: {
      story: {
        inline: false,
        height: 560
      },
      description: {
        story: "The actual surface is open on initial render; no playback is required to see the component. Use the separate interaction examples to exercise opening and dismissal."
      }
    }
  },
  play: async () => {
    await expect(await within(document.body).findByRole("dialog")).toBeVisible();
  }
}`,...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  play: async context => {
    await openReference(context);
    const dialog = within(await within(document.body).findByRole("dialog"));
    await userEvent.click(dialog.getByRole("button", {
      name: "Edit"
    }));
    const body = dialog.getByRole("textbox", {
      name: "Instruction text"
    });
    await userEvent.clear(body);
    await userEvent.type(body, "Use grams for mass.");
    await userEvent.click(dialog.getByRole("button", {
      name: "Save"
    }));
    await expect(context.args.onEdit).toHaveBeenCalledWith({
      title: "Metric units",
      instruction: "Use grams for mass.",
      entryType: "rule"
    });
    await expect(dialog.getByText("Use grams for mass.")).toBeVisible();
    await userEvent.keyboard("{Escape}");
  }
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    editable: false,
    off: true
  },
  play: openReference
}`,...u.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    rejectSave: true
  }
}`,...f.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    reference: "specification"
  },
  play: async context => {
    await openReference(context);
    await expect(await within(document.body).findByText("Smooth oat beverage with a clean finish.")).toBeVisible();
    await userEvent.keyboard("{Escape}");
  }
}`,...g.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    reference: "specification"
  },
  parameters: {
    msw: {
      handlers: responseHandlers("empty")
    }
  },
  play: openReference
}`,...y.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    reference: "specification"
  },
  parameters: {
    msw: {
      handlers: responseHandlers("loading")
    }
  },
  play: openReference
}`,...h.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    reference: "specification"
  },
  parameters: {
    msw: {
      handlers: responseHandlers("error")
    }
  },
  play: openReference
}`,...w.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    reference: "attachment"
  },
  play: async context => {
    await openReference(context);
    await expect(await within(document.body).findByText("Oat flour, pilot batch.")).toBeVisible();
    await userEvent.keyboard("{Escape}");
  }
}`,...b.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    reference: "attachment"
  },
  parameters: {
    msw: {
      handlers: responseHandlers("error")
    }
  },
  play: openReference
}`,...x.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    reference: "attachment"
  },
  parameters: {
    msw: {
      handlers: responseHandlers("loading")
    }
  },
  play: openReference
}`,...S.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Open the real instruction dialog: title and level/type badges, content or editing fields, then action footer. The source selector switches to the distinct target-spec and document-preview anatomies."
      }
    }
  }
}`,...v.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    initialOpen: true,
    reference: "instruction"
  }
}`,...E.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    initialOpen: true,
    reference: "specification"
  }
}`,...O.parameters?.docs?.source}}};const Fe=["Playground","EditInstruction","ReadOnlyInstruction","FailedInstructionSave","Specification","EmptySpecification","LoadingSpecification","SpecificationError","Attachment","AttachmentError","AttachmentLoading","Anatomy","AnatomyInstruction","AnatomySpecification"];export{v as Anatomy,E as AnatomyInstruction,O as AnatomySpecification,b as Attachment,x as AttachmentError,S as AttachmentLoading,m as EditInstruction,y as EmptySpecification,f as FailedInstructionSave,h as LoadingSpecification,l as Playground,u as ReadOnlyInstruction,g as Specification,w as SpecificationError,Fe as __namedExportsOrder,Ve as default};
