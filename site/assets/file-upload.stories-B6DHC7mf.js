import{j as e,r as x,ax as f}from"./iframe-CNrmOxUU.js";import m from"./ScopedComposer.stories-nb0dF4qy.js";import{a as y,F as E,b as w}from"./file-upload-Boy8PUO4.js";import{B as u}from"./button-DCLvV-6D.js";import"./preload-helper-PPVm8Dsz.js";import"./ChatInput-BbBgRWCH.js";import"./AIComposer-CJWfXKJT.js";import"./sheet-BArGBHME.js";import"./overlay-dialog-D9Z2ASxw.js";import"./use-mobile-aXhyYgQ4.js";import"./message-square-CGWV-t_5.js";import"./chevron-right-DuVoHRiK.js";import"./layers-D5Dsx4Z9.js";import"./prompt-input-EH8GeS26.js";import"./textarea-2pjUj096.js";import"./composed-typography-C4xms17p.js";import"./arrow-up-right-Dph3hrwZ.js";import"./sparkles-Cgr13CWu.js";import"./square-D64j-InR.js";import"./loader-circle-CY8Ux3nL.js";import"./arrow-up-BGNlj2YI.js";import"./book-open-Dw13hY0n.js";import"./book-Dckz-iXF.js";import"./plus-Cnzk0n2E.js";import"./ChatInputWithAttachment-Dg4YtONH.js";import"./TiptapPromptInputTextarea-BiZ6hama.js";import"./index-BuDaNooc.js";import"./index-8A8rqLAX.js";import"./index.module-C6D1NF8y.js";import"./use-paginated-api-BzjgU8PC.js";import"./request-DvIYqf0n.js";import"./trackPosthogEvent-HA0W5N2Y.js";import"./jsonApiHandler-BmUvddsL.js";import"./SearchByConfig-B0JbrQf5.js";import"./apiUrl-BfsqMGkV.js";import"./FormulaMentionText-DD2T4JzE.js";import"./FormulaMentionInlineChip-BNby5z2u.js";import"./dialog-C48ISP_I.js";import"./badge-Dkeo1nUP.js";import"./accordion-CALr-DYO.js";import"./accordion-_PUOocUf.js";import"./useCollapsiblePanel-BLgqIzxM.js";import"./skeleton-15SZqd6J.js";import"./use-api-D7M6FYpK.js";import"./package-x-DHV9qLED.js";import"./ChatUploadConflictDialog-CUHFHF0p.js";import"./acceptedFileTypes-BiiB-6uY.js";import"./use-ai-assistant-helpers-B-VsSx8E.js";import"./aiAssistant.selectors-CpGzUKS-.js";import"./sliders-horizontal-qjN_Ysvp.js";import"./corner-down-right-sMmEW_Vt.js";import"./globe-CccJqWTF.js";import"./file-DBP4jNFV.js";import"./image-Djd8y7__.js";import"./file-spreadsheet-CBk139hv.js";import"./presentation-DBIkYw4z.js";import"./file-text-D-Ruufyw.js";import"./featureFlags-R30pJjMx.js";import"./use-current-module-Bhql0gO-.js";import"./use-route-formula-DPdE2SYh.js";import"./use-permissions-D2UHuFv0.js";import"./Indicator-Dxr9oOG7.js";const{expect:l,userEvent:h,within:d}=__STORYBOOK_MODULE_TEST__;function v(t){const[i,a]=x.useState([]);return e.jsxs("div",{className:"pf-story-file-upload-preview",children:[e.jsxs(y,{...t,onFilesAdded:c=>a(g=>[...g,...c]),children:[e.jsx(E,{asChild:!0,children:e.jsx(u,{children:"Select local files"})}),e.jsx(w,{children:e.jsx("p",{children:"Drop files to attach locally"})})]}),e.jsx("output",{"aria-label":"Selected files",children:i.length?i.map(c=>c.name).join(", "):"No files selected"}),e.jsx(u,{variant:"outline",onClick:()=>a([]),children:"Clear local files"})]})}const ke={title:"Components/ProxyAI/File Attachment",id:"components-ai-conversation-file-attachment",component:v,tags:["autodocs"],args:{multiple:!0,accept:".txt,.pdf",disabled:!1},argTypes:{multiple:{control:"boolean"},accept:{control:"text"},disabled:{control:"boolean"}},parameters:{docs:{story:{inline:!1,height:"260px"},description:{component:"FileUpload accepts onFilesAdded(File[]), multiple, accept, disabled and children. FileUploadTrigger opens its hidden native input; asChild requires an interactive child. FileUploadContent is a page-wide overlay for real file drags only; internal navigation, text, and link drags remain with their own targets. This story is isolated in an iframe because the real component attaches window drag handlers; multiple instances must not compete on the same page. It ignores drops inside role=dialog. accept is a picker hint, not validation for dragged files. Host code owns file type/size checks, deduplication, progress, upload and errors. Selection here stores File objects locally and never uploads them."}}}},r={parameters:{docs:{description:{story:"This preview isolates the shared file-selection parts. For the actual composed application appearance, open <a href='./?path=/docs/patterns-ai-scoped-composer--docs' target='_top'>Existing application composer and attachments</a>. That example renders the production host and its real nested components; these primitive defaults are retained here."}}},play:async({canvasElement:t})=>{const i=d(t),a=t.querySelector("input[type=file]");if(!a)throw new Error("Expected actual file input");await h.upload(a,new File(["local"],"recipe.txt",{type:"text/plain"})),await l(i.getByLabelText("Selected files")).toHaveTextContent("recipe.txt"),await h.click(i.getByRole("button",{name:"Clear local files"})),await l(i.getByLabelText("Selected files")).toHaveTextContent("No files selected")}},n={args:{multiple:!1}},s={args:{accept:"image/*"}},p={args:{disabled:!0},play:async({canvasElement:t})=>{await l(d(t).getByRole("button",{name:"Select local files"})).toBeDisabled()}},b=m.component,o={name:"Existing application",parameters:{...m.parameters,controls:{include:[]},docs:{story:{inline:!1,height:640},description:{story:"The Existing application attachment/composer composition. File selection and document/reference actions keep their real shared implementations."}}},render:()=>e.jsx(f,{value:"existing",children:e.jsx(b,{...m.args})}),play:async({canvasElement:t})=>{await l(await d(t).findByRole("textbox")).toBeVisible()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "This preview isolates the shared file-selection parts. For the actual composed application appearance, open <a href='./?path=/docs/patterns-ai-scoped-composer--docs' target='_top'>Existing application composer and attachments</a>. That example renders the production host and its real nested components; these primitive defaults are retained here."
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const input = canvasElement.querySelector<HTMLInputElement>("input[type=file]");
    if (!input) throw new Error("Expected actual file input");
    await userEvent.upload(input, new File(["local"], "recipe.txt", {
      type: "text/plain"
    }));
    await expect(c.getByLabelText("Selected files")).toHaveTextContent("recipe.txt");
    await userEvent.click(c.getByRole("button", {
      name: "Clear local files"
    }));
    await expect(c.getByLabelText("Selected files")).toHaveTextContent("No files selected");
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    multiple: false
  }
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    accept: "image/*"
  }
}`,...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole("button", {
      name: "Select local files"
    })).toBeDisabled();
  }
}`,...p.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Existing application",
  parameters: {
    ...ExistingApplicationMeta.parameters,
    controls: {
      include: []
    },
    docs: {
      story: {
        inline: false,
        height: 640
      },
      description: {
        story: "The Existing application attachment/composer composition. File selection and document/reference actions keep their real shared implementations."
      }
    }
  },
  render: () => <AppModeProvider value="existing">
      <ExistingApplicationExample {...ExistingApplicationMeta.args} />
    </AppModeProvider>,
  play: async ({
    canvasElement
  }) => {
    await expect(await within(canvasElement).findByRole("textbox")).toBeVisible();
  }
}`,...o.parameters?.docs?.source},description:{story:"The production fixture is shared, rather than reimplementing its host or styling.",...o.parameters?.docs?.description}}};const Re=["Playground","SingleFile","Images","Disabled","ExistingApplication"];export{p as Disabled,o as ExistingApplication,s as Images,r as Playground,n as SingleFile,Re as __namedExportsOrder,ke as default};
